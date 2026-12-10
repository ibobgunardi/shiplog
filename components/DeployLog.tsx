import { deployLog, type LogLine } from "@/lib/profile";

const tag: Record<LogLine["kind"], { label: string; cls: string }> = {
  release: { label: "RELEASE", cls: "text-accent" },
  ship: { label: "SHIP   ", cls: "text-sky" },
  merge: { label: "MERGED ", cls: "text-amber" },
  ops: { label: "OPS    ", cls: "text-muted" },
};

export default function DeployLog() {
  return (
    <div className="overflow-hidden rounded-xl border border-line-2 bg-panel/90 backdrop-blur">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-xs text-muted">
        <span>tail -f shiplog.log</span>
        <span className="flex items-center gap-2">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
          from git history
        </span>
      </div>
      <ol className="space-y-2 px-4 py-4 font-mono text-[12.5px] leading-snug">
        {deployLog.map((line, i) => (
          <li key={i} className="line-in flex gap-3" style={{ animationDelay: `${150 + i * 220}ms` }}>
            <span className="shrink-0 text-faint">{line.date}</span>
            <span className={`shrink-0 whitespace-pre ${tag[line.kind].cls}`}>{tag[line.kind].label}</span>
            <span className="text-text">{line.text}</span>
          </li>
        ))}
        <li className="line-in flex gap-3 text-faint" style={{ animationDelay: `${150 + deployLog.length * 220}ms` }}>
          <span>$</span>
          <span className="caret inline-block h-4 w-2 bg-accent" aria-hidden />
        </li>
      </ol>
    </div>
  );
}
