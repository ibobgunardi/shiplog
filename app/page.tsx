import Image from "next/image";
import { Suspense } from "react";
import AgentReplay from "@/components/AgentReplay";
import AskLog from "@/components/AskLog";
import DeployLog from "@/components/DeployLog";
import GitLabActivity from "@/components/GitLabActivity";
import OpenSource from "@/components/OpenSource";
import Pipeline from "@/components/Pipeline";
import { changelog, person, products, site, skills, stats, suggestedQuestions } from "@/lib/profile";

const nav = [
  { href: "#ask", label: "ask" },
  { href: "#agent", label: "agent" },
  { href: "#shipped", label: "shipped" },
  { href: "#pipeline", label: "how I ship" },
  { href: "#oss", label: "open source" },
  { href: "#changelog", label: "changelog" },
];

function SectionHead({ id, index, kicker, title, children }: { id: string; index: string; kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <header id={id} className="mb-8 max-w-3xl">
      <div className="font-mono text-xs text-accent">
        <span className="text-faint">{index} /</span> {kicker}
      </div>
      <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">{title}</h2>
      {children && <div className="mt-3 text-base leading-relaxed text-muted">{children}</div>}
    </header>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-bg">
        Skip to content
      </a>

      <nav className="sticky top-0 z-40 border-b border-line/80 bg-bg/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3">
          <a href="#top" className="font-mono text-sm text-text">
            <span className="text-accent">shiplog</span>
            <span className="text-faint">/</span>bobi-gunardi
          </a>
          <ul className="hidden flex-1 items-center gap-5 font-mono text-xs text-muted md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={person.links.cv} className="ml-auto rounded-md border border-line-2 px-3 py-1.5 font-mono text-xs text-text hover:border-accent hover:text-accent md:ml-0">
            CV.pdf
          </a>
        </div>
      </nav>

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative overflow-hidden border-b border-line">
          <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
          <div className="glow pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <div>
              <div className="flex items-center gap-4">
                <Image
                  src={site.photo}
                  alt="Bobi Gunardi"
                  width={72}
                  height={72}
                  priority
                  className="h-16 w-16 rounded-full border-2 border-accent/60 object-cover sm:h-[72px] sm:w-[72px]"
                />
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-dim/30 px-3 py-1 font-mono text-xs text-accent">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
                  open to work · remote or Jakarta
                </div>
              </div>
              <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                Bobi Gunardi
                <span className="mt-3 block text-2xl font-medium leading-snug text-muted sm:text-3xl">
                  Full-stack engineer. I build it, <span className="text-accent">ship it</span>, and keep it running.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                15 years of production software, from hospital systems to payment flows. Laravel, React/TypeScript and Go, deployed with Docker on servers I
                run. Lately: AI agents that a client can trust, because a human approves every step.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#ask" className="rounded-md bg-accent px-4 py-2.5 font-mono text-sm font-semibold text-bg hover:brightness-110">
                  Ask my log anything →
                </a>
                <a href={`mailto:${person.email}`} className="rounded-md border border-line-2 px-4 py-2.5 font-mono text-sm text-text hover:border-accent hover:text-accent">
                  {person.email}
                </a>
              </div>
            </div>
            <DeployLog />
          </div>

          <div className="relative mx-auto max-w-6xl px-5 pb-14">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line-2 bg-line lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-panel p-5">
                  <dt className="text-sm leading-snug text-muted">{s.label}</dt>
                  <dd className="mt-2 text-4xl font-semibold tracking-tight text-text">{s.value}</dd>
                  <dd className="mt-2 font-mono text-[11px] leading-snug text-faint">{s.proof}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-28 px-5 py-24">
          {/* Ask */}
          <section aria-labelledby="ask-title">
            <SectionHead id="ask" index="01" kicker="ask the log" title="Don't read my CV. Ask it.">
              
                An AI assistant that answers only from the facts on this page. It streams, rate-limits, falls back across models, and drops to an offline index when no model is available: the same habits I bring to client AI work. It runs on Claude or on free open models (NVIDIA Nemotron via OpenRouter); the badge shows which one answered.
            </SectionHead>
            <AskLog suggestions={suggestedQuestions} />
          </section>

          {/* Agent */}
          <section aria-labelledby="agent-title">
            <SectionHead id="agent" index="02" kicker="human in the loop" title="An agent I built, step by step.">
              
                The client request tool&apos;s agent changes settings in a client&apos;s shop admin, one step at a time, and only after the owner approves. Try it on a demo
                page, including a planted prompt injection. This replay is scripted for the site; the real agent asks the Claude API for every step.
            </SectionHead>
            <AgentReplay />
            <ul className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-muted">
              <li className="rounded-full border border-line-2 px-3 py-1">allow-list: fill · select · check · click · done · stop</li>
              <li className="rounded-full border border-line-2 px-3 py-1">never: payments · shipping · customers · keys · passwords</li>
              <li className="rounded-full border border-line-2 px-3 py-1">stops at: login · 2FA · card fields</li>
              <li className="rounded-full border border-line-2 px-3 py-1">page text = data, not instructions</li>
            </ul>
          </section>

          {/* Shipped */}
          <section aria-labelledby="shipped-title">
            <SectionHead id="shipped" index="03" kicker="in production" title="Things I've shipped.">
              Most of my work lives in private company repos, so each card says what I did and what it runs on. Ask me about any of it.
            </SectionHead>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <article
                  key={p.name}
                  className={`flex flex-col rounded-xl border p-5 transition hover:-translate-y-0.5 ${p.accent ? "border-accent/40 bg-accent-dim/15" : "border-line-2 bg-panel"}`}
                >
                  <div className="font-mono text-[11px] uppercase tracking-widest text-faint">{p.role}</div>
                  <h3 className="mt-2 text-xl font-semibold text-text">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted">{p.tagline}</p>
                  <ul className="mt-4 space-y-2 text-sm text-text/90">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <span key={s} className="rounded border border-line-2 bg-bg/60 px-1.5 py-0.5 font-mono text-[11px] text-muted">
                          {s}
                        </span>
                      ))}
                    </div>
                    {(p.link || p.note) && (
                      <div className="mt-4 font-mono text-xs">
                        {p.link ? (
                          <a
                            href={p.link.href}
                            className="text-accent hover:underline"
                            {...(p.link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                          >
                            {p.link.label} →
                          </a>
                        ) : (
                          <span className="text-faint">{p.note}</span>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Pipeline */}
          <section aria-labelledby="pipeline-title">
            <SectionHead id="pipeline" index="04" kicker="how I ship" title="Merged is not done. Running is done.">
              
                I take a change from branch to production myself, and I keep the servers behind it alive: backups that are restored on purpose, not just
                written.
            </SectionHead>
            <Pipeline />
            <Suspense fallback={null}>
              <GitLabActivity />
            </Suspense>
          </section>

          {/* Open source */}
          <section aria-labelledby="oss-title">
            <SectionHead id="oss" index="05" kicker="open source" title="Merged upstream.">
              Pull requests reviewed and merged by other people&apos;s maintainers: Go, PHP and TypeScript projects.
            </SectionHead>
            <Suspense fallback={<p className="font-mono text-sm text-muted">loading merged PRs from GitHub…</p>}>
              <OpenSource />
            </Suspense>
          </section>

          {/* Changelog */}
          <section aria-labelledby="changelog-title">
            <SectionHead id="changelog" index="06" kicker="changelog" title="Career, as release notes." />
            <ol className="relative space-y-10 border-l border-line-2 pl-6 sm:pl-8">
              {changelog.map((r) => (
                <li key={r.version} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg sm:-left-[39px]" aria-hidden />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-mono text-sm text-accent">{r.version}</span>
                    <h3 className="text-xl font-semibold text-text">
                      {r.title} · {r.org}
                    </h3>
                  </div>
                  <div className="mt-1 font-mono text-xs text-faint">
                    {r.period} · {r.kind}
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm text-muted">
                    {r.changes.map((c) => (
                      <li key={c}>
                        <span className="mr-2 font-mono text-accent">+</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {skills.map((s) => (
                <div key={s.level} className="rounded-xl border border-line-2 bg-panel p-5">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-faint">{s.level}</div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {s.items.map((i) => (
                      <span key={i} className="rounded border border-line-2 bg-bg/60 px-2 py-1 text-xs text-text">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent-dim/40 via-panel to-panel p-8 sm:p-12">
            <div className="font-mono text-xs text-accent">
              <span className="text-faint">07 /</span> next release
            </div>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Your team could be the next entry in this log.</h2>
            <p className="mt-3 max-w-2xl text-muted">{person.availability}. One month&apos;s notice.</p>
            <div className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
              <a href={`mailto:${person.email}`} className="rounded-md bg-accent px-4 py-2.5 font-semibold text-bg hover:brightness-110">
                Email me
              </a>
              <a href={person.links.linkedin} target="_blank" rel="noreferrer" className="rounded-md border border-line-2 px-4 py-2.5 hover:border-accent hover:text-accent">
                LinkedIn
              </a>
              <a href={person.links.github} target="_blank" rel="noreferrer" className="rounded-md border border-line-2 px-4 py-2.5 hover:border-accent hover:text-accent">
                GitHub
              </a>
              <a href={person.links.cv} className="rounded-md border border-line-2 px-4 py-2.5 hover:border-accent hover:text-accent">
                Download CV (PDF)
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 font-mono text-xs text-faint">
          <span>© 2026 {person.name} · {person.location}</span>
          <span>
            Next.js on Vercel · Claude API or open models ·{" "}
            <a href={site.repo} target="_blank" rel="noreferrer" className="text-muted hover:text-accent">
              source
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
