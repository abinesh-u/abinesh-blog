import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { SectionLabel } from "@/components/typography";

const heroUrl = "/assets/home/abinesh-portrait.svg";
import { systems, articles, projects } from "@/lib/content";

import {
  Hero,
  FeaturedProjects,
  FeaturedSystems,
  LatestArticles,
  CurrentFocus,
  ClosingCTA,
} from "@/features/home";

import { siteMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abinesh U — Designing Intelligent Systems" },
      {
        name: "description",
        content:
          "AI engineer designing agentic AI, multi-agent architectures and production AI infrastructure. Architecture breakdowns, case studies and long-form technical writing.",
      },
      { property: "og:title", content: "Abinesh U — Designing Intelligent Systems" },
      {
        property: "og:description",
        content: "Agentic AI · Multi-Agent Architectures · Production AI Infrastructure",
      },
      { property: "og:url", content: `${siteMetadata.url}/` },
      { property: "og:image", content: siteMetadata.imageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Abinesh U — Designing Intelligent Systems" },
      {
        name: "twitter:description",
        content: "Agentic AI · Multi-Agent Architectures · Production AI Infrastructure",
      },
      { name: "twitter:image", content: siteMetadata.imageUrl },
    ],
    links: [{ rel: "canonical", href: `${siteMetadata.url}/` }],
  }),
  component: Home,
});

function Home() {
  const [activeMapping, setActiveMapping] = useState<string | null>(null);

  return (
    <SiteShell>
      <Hero activeMapping={activeMapping} />
      <FeaturedProjects />
      <FeaturedSystems />
      <LatestArticles />
      <CurrentFocus onHoverMapping={setActiveMapping} />
      <ClosingCTA />
    </SiteShell>
  );
}

// ArchitectureFlow replaced by inline flowchart nodes styled to match the ChatGPT reference design
