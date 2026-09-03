import { Link } from "@tanstack/react-router";
import { SectionLabel } from "@/components/typography";
import { projects } from "@/lib/content";

export function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-32">
      <SectionLabel index="02">Featured projects</SectionLabel>
      <div className="grid lg:grid-cols-3 gap-px bg-hairline border hairline">
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            to="/projects"
            hash={p.slug}
            className="bg-background p-8 border border-transparent hover:border-foreground/20 hover:bg-secondary/35 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.03)] transition-all duration-300 ease-expo group flex flex-col reveal-trigger"
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            <div className="flex items-center justify-between">
              <span className="mono-caps text-muted-foreground">{p.index}</span>
              <span className="mono-caps text-muted-foreground">{p.year}</span>
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-tight group-hover:underline underline-offset-4">
              {p.title}
            </h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
              {p.abstract}
            </p>
            <div className="mt-6 mono-caps flex items-center gap-1">
              <span>Case study</span>
              <span className="inline-block transition-transform duration-300 ease-expo group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
