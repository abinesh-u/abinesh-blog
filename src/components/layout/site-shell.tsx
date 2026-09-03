import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { socialLinksList, siteMetadata } from "@/lib/metadata";
import { systems, projects } from "@/lib/content";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/systems", label: "Systems" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll reveal observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -10px 0px",
        threshold: 0.01,
      },
    );

    const observeElements = () => {
      const elements = document.querySelectorAll(
        ".reveal-trigger, .reveal-trigger-scale, .reveal-trigger-left, .reveal-trigger-right",
      );
      elements.forEach((el) => {
        if (!el.classList.contains("reveal-active")) {
          observer.observe(el);
        }
      });
    };

    // Observe initial elements
    observeElements();

    // Use MutationObserver to observe elements loaded after data/route transition finishes
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 flex justify-center pt-4 px-4">
      <div className="flex items-center gap-6 rounded-full backdrop-blur-xl bg-background/60 border border-hairline shadow-sm px-6 h-12">
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <img
            src="/assets/common/logo.svg"
            alt="Abinesh U Logo"
            className="h-5 w-auto object-contain dark:invert"
          />
          <img
            src="/assets/common/wordmark.svg"
            alt="Abinesh U"
            className="h-3 w-auto object-contain dark:invert hidden sm:block"
          />
        </Link>
        <div className="hidden md:block w-px h-5 bg-hairline" />
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="group relative text-[13px] text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-full hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              activeProps={{
                className:
                  "group relative text-[13px] text-foreground font-medium px-3 py-1.5 rounded-full bg-secondary/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block w-px h-5 bg-hairline" />
        <Link
          to="/contact"
          className="group hidden md:inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest bg-foreground text-background rounded-full px-4 py-1.5 hover:opacity-90 active:scale-[0.98] transition-all duration-300 ease-expo focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <span>Contact</span>
          <span className="inline-block transition-transform duration-300 ease-expo group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  const footerNav = [
    { to: "/" as const, label: "Home" },
    { to: "/about" as const, label: "About" },
    { to: "/systems" as const, label: "Systems" },
    { to: "/projects" as const, label: "Projects" },
    { to: "/blog" as const, label: "Blog" },
    { to: "/contact" as const, label: "Contact" },
  ];

  return (
    <footer className="mt-40 bg-background relative z-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-16">
        {/* Grid of columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand & Status Column */}
          <div
            className="col-span-2 md:col-span-3 lg:col-span-1 space-y-6 reveal-trigger"
            style={{ transitionDelay: "50ms" }}
          >
            <div className="flex items-center gap-3">
              <img
                src="/assets/common/logo.svg"
                alt="Abinesh U Logo"
                className="h-6 w-auto object-contain dark:invert"
              />
              <img
                src="/assets/common/wordmark.svg"
                alt="Abinesh U"
                className="h-3.5 w-auto object-contain dark:invert"
              />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              Designing intelligent systems, agentic architectures, and production-grade runtimes.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground bg-secondary/35 border border-hairline px-2.5 py-1.5 rounded w-fit">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                <span>All systems operational</span>
              </div>
              <p className="font-mono text-[9px] text-muted-foreground leading-relaxed">
                © {new Date().getFullYear()} Abinesh U.
                <br />
                All architectures fully documented.
              </p>
            </div>
          </div>

          {/* Directory Column */}
          <div className="reveal-trigger" style={{ transitionDelay: "100ms" }}>
            <div className="text-[11px] font-mono uppercase tracking-widest text-foreground/80 mb-4">
              Navigation
            </div>
            <ul className="space-y-2">
              {footerNav.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-200 block py-1"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Systems Column */}
          <div className="reveal-trigger" style={{ transitionDelay: "150ms" }}>
            <div className="text-[11px] font-mono uppercase tracking-widest text-foreground/80 mb-4">
              Systems
            </div>
            <ul className="space-y-2">
              {systems.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/systems"
                    className="text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-200 block py-1 truncate max-w-[180px]"
                    title={s.title}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Case Studies Column */}
          <div className="reveal-trigger" style={{ transitionDelay: "200ms" }}>
            <div className="text-[11px] font-mono uppercase tracking-widest text-foreground/80 mb-4">
              Case Studies
            </div>
            <ul className="space-y-2">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/projects"
                    hash={p.slug}
                    className="text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-200 block py-1"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Gateways Column */}
          <div className="reveal-trigger" style={{ transitionDelay: "250ms" }}>
            <div className="text-[11px] font-mono uppercase tracking-widest text-foreground/80 mb-4">
              Gateways
            </div>
            <ul className="space-y-2">
              {socialLinksList.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center gap-1 py-1"
                  >
                    <span>{l.label}</span>
                    <span className="text-[10px] text-muted-foreground/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
