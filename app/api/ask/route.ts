import Anthropic from "@anthropic-ai/sdk";
import { answerFromIndex, buildSystemPrompt } from "@/lib/knowledge";
import { site } from "@/lib/profile";

export const maxDuration = 60;

// Provider order: Claude if ANTHROPIC_API_KEY is set, else free models on OpenRouter if OPENROUTER_API_KEY is set,
// else the offline index. Every path ends in the index if the model can't answer.
const CLAUDE_MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5-5";
const OPENROUTER_MODELS = (
  process.env.OPENROUTER_MODELS || "nvidia/nemotron-3.5-lightning:free,nvidia/nemotron-3-ultra-550b-a55b:free,google/gemma-4-31b-it:free"
)
  .split(",")
  .map((m) => m.trim())
  .filter(Boolean);

const SYSTEM = buildSystemPrompt();

const MAX_MESSAGES = 10; // conversation turns kept
const MAX_CHARS = 600; // per visitor message
const MAX_OUTPUT_TOKENS = 1500; // hard cost cap for a public endpoint; answers are a few sentences
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20; // per IP per window (best effort: per server instance)

type Msg = { role: "user" | "assistant"; content: string };

const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_REQUESTS;
}

function parseMessages(body: unknown): Msg[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) return null;
  const raw = (body as { messages: unknown[] }).messages.slice(-MAX_MESSAGES);
  const out: Msg[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, role === "user" ? MAX_CHARS : 4000);
    if (!text) return null;
    out.push({ role, content: text });
  }
  // Conversations must start and end with the visitor.
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

const encoder = new TextEncoder();

function headers(mode: string, model?: string): HeadersInit {
  return {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Answer-Mode": mode,
    ...(model ? { "X-Answer-Model": model } : {}),
  };
}

function fallbackText(reason: string, question: string, wrote: boolean): string {
  return `${wrote ? "\n\n" : ""}${reason}, so here is what the log index says:\n\n${answerFromIndex(question)}`;
}

// --- Claude (Anthropic SDK) -------------------------------------------------------------------------------------

function claudeStream(messages: Msg[], question: string): Response {
  const client = new Anthropic();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let wrote = false;
      try {
        const response = client.beta.messages.stream({
          model: CLAUDE_MODEL,
          max_tokens: MAX_OUTPUT_TOKENS,
          output_config: { effort: "low" },
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
          messages,
        });

        for await (const event of response) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            wrote = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }

        const final = await response.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode(`${wrote ? "\n\n" : ""}I can't help with that one. Ask me about Bobi's work instead.`));
        } else if (final.stop_reason === "max_tokens") {
          controller.enqueue(encoder.encode("…\n\n(Answer cut short. Ask a narrower question.)"));
        }
      } catch (error) {
        const reason =
          error instanceof Anthropic.RateLimitError
            ? "The AI is busy right now"
            : error instanceof Anthropic.AuthenticationError
              ? "The AI key isn't working"
              : error instanceof Anthropic.APIError
                ? "The AI is unavailable right now"
                : "The connection dropped";
        controller.enqueue(encoder.encode(fallbackText(reason, question, wrote)));
      } finally {
        controller.close();
      }
    },
  });
  return new Response(body, { headers: headers("claude", CLAUDE_MODEL) });
}

// --- Free models on OpenRouter (OpenAI-compatible streaming API) --------------------------------------------------

async function openRouterStream(messages: Msg[], question: string): Promise<Response> {
  // Try each model until one accepts the request; free models come and go and have tight rate limits.
  let upstream: globalThis.Response | null = null;
  let model = "";
  for (const candidate of OPENROUTER_MODELS) {
    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": site.url,
          "X-Title": "Shiplog",
        },
        body: JSON.stringify({
          model: candidate,
          stream: true,
          max_tokens: MAX_OUTPUT_TOKENS,
          messages: [{ role: "system", content: SYSTEM }, ...messages],
        }),
      });
      if (res.ok && res.body) {
        upstream = res;
        model = candidate;
        break;
      }
      await res.body?.cancel();
    } catch {
      // network error: try the next model
    }
  }

  if (!upstream?.body) {
    return new Response(fallbackText("The free AI models are busy right now", question, false), { headers: headers("index") });
  }

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let wrote = false;
      let buffer = "";
      try {
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue; // skips ": OPENROUTER PROCESSING" keep-alives
            const data = trimmed.slice(5).trim();
            if (data === "[DONE]") continue;
            let chunk: { choices?: { delta?: { content?: string | null }; finish_reason?: string | null }[]; error?: { message?: string } };
            try {
              chunk = JSON.parse(data);
            } catch {
              continue;
            }
            if (chunk.error) throw new Error(chunk.error.message || "upstream error");
            const text = chunk.choices?.[0]?.delta?.content;
            if (text) {
              wrote = true;
              controller.enqueue(encoder.encode(text));
            }
            if (chunk.choices?.[0]?.finish_reason === "length") {
              controller.enqueue(encoder.encode("…\n\n(Answer cut short. Ask a narrower question.)"));
            }
          }
        }
        if (!wrote) controller.enqueue(encoder.encode(fallbackText("The model returned nothing", question, false)));
      } catch {
        controller.enqueue(encoder.encode(fallbackText("The AI stopped mid-answer", question, wrote)));
      } finally {
        controller.close();
      }
    },
  });
  return new Response(body, { headers: headers("openrouter", model) });
}

// --- Route --------------------------------------------------------------------------------------------------------

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response("Send JSON: { messages: [{ role, content }] }", { status: 400 });
  }

  const messages = parseMessages(body);
  if (!messages) return new Response("Ask a question first.", { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return new Response("That's a lot of questions. Take a breather, or email Bobi directly at gunz.bobz@gmail.com.", {
      status: 429,
      headers: headers("limit"),
    });
  }

  const question = messages[messages.length - 1].content;

  if (process.env.ANTHROPIC_API_KEY) return claudeStream(messages, question);
  if (process.env.OPENROUTER_API_KEY) return openRouterStream(messages, question);
  return new Response(answerFromIndex(question), { headers: headers("index") });
}
