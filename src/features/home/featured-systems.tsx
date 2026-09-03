import { Link } from "@tanstack/react-router";
import { SectionLabel } from "@/components/typography";
import { systems } from "@/lib/content";

export function FeaturedSystems() {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-32">
      <SectionLabel index="03">Featured architecture breakdowns</SectionLabel>
      <div className="grid md:grid-cols-2 gap-px bg-hairline border hairline">
        {systems.slice(0, 4).map((s, i) => (
          <Link
            key={s.slug}
            to="/systems"
            className="bg-background p-8 border border-transparent hover:border-foreground/20 hover:bg-secondary/35 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.03)] transition-all duration-300 ease-expo group reveal-trigger"
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            <div className="flex items-center justify-between">
              <span className="mono-caps text-muted-foreground">{s.index}</span>
              <span className="mono-caps text-muted-foreground">{s.entries} entries</span>
            </div>
            <h3 className="mt-8 text-3xl font-semibold tracking-tighter group-hover:underline underline-offset-4">
              {s.title}
            </h3>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-md">
              {s.description}
            </p>
            <div className="mt-8 mono-meta flex items-center gap-1">
              <span>Read breakdown</span>
              <span className="inline-block transition-transform duration-300 ease-expo group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-6 text-right">
        <Link
          to="/systems"
          className="mono-caps hover:underline underline-offset-4 inline-flex items-center gap-1 group"
        >
          <span>View all systems</span>
          <span className="inline-block transition-transform duration-300 ease-expo group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
