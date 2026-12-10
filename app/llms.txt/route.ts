import { profileMarkdown } from "@/lib/knowledge";
import { person, site } from "@/lib/profile";

// llms.txt: a plain-text summary for AI search tools and assistants (https://llmstxt.org).
export function GET() {
  const body = `# ${person.name}

> ${site.description}

- Site: ${site.url}
- Email: ${person.email}
- GitHub: ${person.links.github}
- LinkedIn: ${person.links.linkedin}
- CV (PDF): ${site.url}${person.links.cv}
- Source of this site: ${site.repo}

${profileMarkdown().replace(/^# .*\n/, "")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
