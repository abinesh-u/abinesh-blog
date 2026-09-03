import { Link } from "@tanstack/react-router";
import { SectionLabel } from "@/components/typography";
import { articles } from "@/lib/content";

export function LatestArticles() {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-32">
      <SectionLabel index="04">Latest articles</SectionLabel>
      <div className="border-t hairline">
        {articles.map((a, i) => (
          <Link
            key={a.slug}
            to="/blog"
            className="group grid grid-cols-12 gap-6 py-8 border-b hairline hover:bg-secondary/40 transition-colors px-2 -mx-2 reveal-trigger"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <div className="col-span-12 md:col-span-2 mono-caps text-muted-foreground">
              {a.date}
            </div>
            <div className="col-span-12 md:col-span-8">
              <div className="mono-caps text-muted-foreground">{a.category}</div>
              <h3 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tighter leading-[1.05] group-hover:underline underline-offset-4">
                {a.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                {a.excerpt}
              </p>
            </div>
            <div className="col-span-12 md:col-span-2 md:text-right mono-caps text-muted-foreground">
              {a.readTime}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
