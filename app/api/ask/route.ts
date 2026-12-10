import Anthropic from "@anthropic-ai/sdk";
import { answerFromIndex, buildSystemPrompt } from "@/lib/knowledge";

export const maxDuration = 60;

// Claude Opus 5.5 by default; set ANTHROPIC_MODEL (e.g. claude-haiku-5-5) to trade quality for cost.
const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5-5";
const SYSTEM = buildSystemPrompt();

const MAX_MESSAGES = 10; // conversation turns kept
const MAX_CHARS = 600; // per message
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20; // per IP per window (best effort: per server instance)

const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_REQUESTS;
}

function parseMessages(body: unknown): Anthropic.Beta.Messages.BetaMessageParam[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) return null;
  const raw = (body as { messages: unknown[] }).messages.slice(-MAX_MESSAGES);
  const out: Anthropic.Beta.Messages.BetaMessageParam[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, role === "user" ? MAX_CHARS : 4000);
    if (!text) return null;
    out.push({ role, content: text });
  }
  // The API needs the conversation to start and end with the visitor.
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

const textHeaders = (mode: string) => ({
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Answer-Mode": mode,
});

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
      headers: textHeaders("limit"),
    });
  }

  const question = messages[messages.length - 1].content as string;

  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(answerFromIndex(question), { headers: textHeaders("index") });
  }

  const client = new Anthropic();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let wrote = false;
      try {
        const response = client.beta.messages.stream({
          model: MODEL,
          max_tokens: 1500, // hard cost cap for a public endpoint; answers are a few sentences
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
        controller.enqueue(
          encoder.encode(`${wrote ? "\n\n" : ""}${reason}, so here is what the log index says:\n\n${answerFromIndex(question)}`),
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, { headers: { ...textHeaders("claude"), "X-Answer-Model": MODEL } });
}
