import { type ReactNode } from "react";

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline gap-6 mb-12">
      <span className="font-mono text-xs font-medium tabular-nums text-foreground">{index}</span>
      <span className="h-px flex-1 bg-foreground/15" />
      <span className="mono-caps text-foreground">{children}</span>
    </div>
  );
}

