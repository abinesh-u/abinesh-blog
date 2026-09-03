import { Link } from "@tanstack/react-router";

export function ClosingCTA() {
  return (
    <section className="relative border-t hairline mt-20 -mb-32 overflow-hidden reveal-trigger">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-6 lg:px-10"
      >
        <div className="relative h-full w-full">
          {[0, 25, 50, 75, 100].map((p) => (
            <div
              key={p}
              className="absolute top-0 bottom-0 w-px bg-foreground/[0.06]"
              style={{ left: `${p}%` }}
            />
          ))}
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-20 md:py-24 text-center">
        <div className="mono-caps text-muted-foreground reveal-trigger delay-100">
          06 / Next step
        </div>
        <h2 className="mt-8 display-lg max-w-4xl mx-auto reveal-trigger delay-200">
          Let's build something
          <br />
          <span className="italic font-normal">worth documenting.</span>
        </h2>
        <p className="mt-8 text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed reveal-trigger delay-300">
          Whether it's a system architecture review, a writing collaboration, or an idea you want to
          stress-test — I'm reachable.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4 reveal-trigger delay-450">
          <Link
            to="/contact"
            className="group text-xs font-mono uppercase tracking-widest bg-foreground text-background px-6 py-3.5 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring inline-flex items-center gap-1.5"
          >
            <span>Get in touch</span>
            <span className="inline-block transition-transform duration-300 ease-expo group-hover:translate-x-1">
              →
            </span>
          </Link>
          <Link
            to="/systems"
            className="group text-xs font-mono uppercase tracking-widest border border-foreground px-6 py-3.5 hover:bg-foreground hover:text-background transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring inline-flex items-center gap-1.5"
          >
            <span>Explore systems</span>
            <span className="inline-block transition-transform duration-300 ease-expo group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
