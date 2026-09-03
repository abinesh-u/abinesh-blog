import React from "react";
import { Link } from "@tanstack/react-router";
import { SectionLabel } from "@/components/typography";

export function FocusTag({ k, label }: { k: string; label: string }) {
  return (
    <div className="bg-background px-4 py-4">
      <div className="mono-meta text-muted-foreground">/ {k}</div>
      <div className="mt-2 text-sm font-medium tracking-tight">{label}</div>
    </div>
  );
}

export function Pill({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span className="text-base text-foreground">{icon}</span>
      <span className="text-foreground">{children}</span>
    </span>
  );
}

export function DiagramNode({ label }: { label: string }) {
  return (
    <div className="border hairline bg-background px-3 py-2 text-center">
      <span className="mono-caps">{label}</span>
    </div>
  );
}

export function Connector() {
  return (
    <div className="flex justify-center my-1">
      <div className="w-px h-5 bg-hairline" />
    </div>
  );
}

export function Stat({ k, label }: { k: string; label: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="text-xl font-semibold tracking-tight">{k}</span>
      <span className="mono-caps text-muted-foreground">{label}</span>
    </div>
  );
}

export function CurrentFocus({
  onHoverMapping,
}: {
  onHoverMapping: (mapping: string | null) => void;
}) {
  const focus = [
    {
      k: "01",
      mapping: "memory",
      title: "Memory-first agent design",
      body: "Treating episodic and semantic memory as the core architecture, not a bolt-on.",
    },
    {
      k: "02",
      mapping: "eval",
      title: "Evaluation as infrastructure",
      body: "Continuous eval harnesses that run with every change, not just at launch.",
    },
    {
      k: "03",
      mapping: "context",
      title: "Context engineering",
      body: "Designing the information environment an agent operates inside — instructions, retrieval, tools, state.",
    },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-32">
      <SectionLabel index="05">Current focus</SectionLabel>
      <div className="grid md:grid-cols-3 border hairline">
        {focus.map((f, i) => (
          <div
            key={f.k}
            onMouseEnter={() => onHoverMapping(f.mapping)}
            onMouseLeave={() => onHoverMapping(null)}
            className={`p-8 hover:bg-secondary/40 transition-colors duration-300 ${i !== focus.length - 1 ? "md:border-r" : ""} border-b md:border-b-0 hairline reveal-trigger`}
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            <div className="mono-caps text-muted-foreground">/ {f.k}</div>
            <h3 className="mt-4 text-xl font-semibold tracking-tight">{f.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
