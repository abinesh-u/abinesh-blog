import { describe, expect, mock, test } from "bun:test";
import { readFileSync } from "fs";
import { join } from "path";

mock.module("@tanstack/react-start/server-entry", () => ({
  default: {
    fetch: async () => new Response("ok", { status: 200 }),
  },
}));

mock.module("@tanstack/react-router", () => ({
  createFileRoute: () => (options: Record<string, unknown>) => ({ options }),
  Link: () => null,
}));

import server from "../src/server";
import { siteMetadata } from "../src/lib/metadata";
import { Route as HomeRoute } from "../src/routes/index";
import { Route as AboutRoute } from "../src/routes/about";
import { Route as SystemsRoute } from "../src/routes/systems";
import { Route as ProjectsRoute } from "../src/routes/projects";
import { Route as BlogRoute } from "../src/routes/blog";
import { Route as ContactRoute } from "../src/routes/contact";
import { Route as SitemapRoute } from "../src/routes/sitemap[.]xml";
import { Route as RssRoute } from "../src/routes/rss[.]xml";

type HeadResult = {
  meta?: Array<{ property?: string; content?: string }>;
  links?: Array<{ rel?: string; href?: string }>;
};

type HeadFn = () => HeadResult;

describe("Canonical domain configuration (www.abineshu.dev)", () => {
  test("server.ts serves https://www.abineshu.dev without redirecting", async () => {
    const req = new Request("https://www.abineshu.dev/about", {
      headers: { host: "www.abineshu.dev" },
    });
    const res = await server.fetch(req, {}, {});
    expect(res.status).toBe(200);
    expect(res.headers.get("location")).toBeNull();
  });

  test("server.ts redirects apex, http, and vercel.app hosts to https://www.abineshu.dev", async () => {
    const cases = [
      {
        url: "https://abineshu.dev/blog/loop-engineering",
        host: "abineshu.dev",
        expected: "https://www.abineshu.dev/blog/loop-engineering",
      },
      {
        url: "http://www.abineshu.dev/contact?ref=test",
        host: "www.abineshu.dev",
        expected: "https://www.abineshu.dev/contact?ref=test",
      },
      {
        url: "https://abinesh-blog.vercel.app/systems",
        host: "abinesh-blog.vercel.app",
        expected: "https://www.abineshu.dev/systems",
      },
    ];

    for (const c of cases) {
      const req = new Request(c.url, { headers: { host: c.host } });
      const res = await server.fetch(req, {}, {});
      expect(res.status).toBe(308);
      expect(res.headers.get("location")).toBe(c.expected);
    }
  });

  test("server.ts does not redirect localhost", async () => {
    const req = new Request("http://localhost:8080/", {
      headers: { host: "localhost:8080" },
    });
    const res = await server.fetch(req, {}, {});
    expect(res.status).toBe(200);
  });

  test("siteMetadata uses https://www.abineshu.dev", () => {
    expect(siteMetadata.url).toBe("https://www.abineshu.dev");
    expect(siteMetadata.imageUrl).toBe(
      "https://www.abineshu.dev/assets/about/abinesh-public-profile.png",
    );
  });

  test("route head canonical and og:url tags match https://www.abineshu.dev", () => {
    const routes: Array<{ route: { options: { head?: HeadFn } }; path: string }> = [
      { route: HomeRoute as unknown as { options: { head?: HeadFn } }, path: "/" },
      { route: AboutRoute as unknown as { options: { head?: HeadFn } }, path: "/about" },
      { route: SystemsRoute as unknown as { options: { head?: HeadFn } }, path: "/systems" },
      { route: ProjectsRoute as unknown as { options: { head?: HeadFn } }, path: "/projects" },
      { route: BlogRoute as unknown as { options: { head?: HeadFn } }, path: "/blog" },
      { route: ContactRoute as unknown as { options: { head?: HeadFn } }, path: "/contact" },
    ];

    for (const { route, path } of routes) {
      const head = route.options.head?.();
      expect(head).toBeDefined();
      const expectedUrl = `https://www.abineshu.dev${path}`;
      const canonical = head?.links?.find((l) => l.rel === "canonical");
      const ogUrl = head?.meta?.find((m) => m.property === "og:url");
      expect(canonical?.href).toBe(expectedUrl);
      expect(ogUrl?.content).toBe(expectedUrl);
    }
  });

  test("sitemap.xml and rss.xml use https://www.abineshu.dev", async () => {
    const sitemapHandler = (
      SitemapRoute as unknown as {
        options: { server: { handlers: { GET: () => Promise<Response> } } };
      }
    ).options.server.handlers.GET;
    const sitemapRes = await sitemapHandler();
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("<loc>https://www.abineshu.dev/</loc>");
    expect(sitemapXml).toContain("<loc>https://www.abineshu.dev/contact</loc>");
    expect(sitemapXml).not.toContain("https://abineshu.dev");

    const rssHandler = (
      RssRoute as unknown as {
        options: { server: { handlers: { GET: () => Promise<Response> } } };
      }
    ).options.server.handlers.GET;
    const rssRes = await rssHandler();
    const rssXml = await rssRes.text();
    expect(rssXml).toContain("<link>https://www.abineshu.dev/blog</link>");
    expect(rssXml).toContain('href="https://www.abineshu.dev/rss.xml"');
    expect(rssXml).not.toContain("https://abineshu.dev");
  });

  test("robots.txt, llms.txt, and vercel.json match https://www.abineshu.dev", () => {
    const robots = readFileSync(join(process.cwd(), "public/robots.txt"), "utf8");
    expect(robots).toContain("Sitemap: https://www.abineshu.dev/sitemap.xml");
    expect(robots).not.toContain("https://abineshu.dev");

    const llms = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");
    expect(llms).toContain("https://www.abineshu.dev/");
    expect(llms).not.toContain("https://abineshu.dev");

    const vercelConfig = JSON.parse(readFileSync(join(process.cwd(), "vercel.json"), "utf8")) as {
      redirects: Array<{
        has: Array<{ type: string; value: string }>;
        destination: string;
      }>;
    };
    const wwwRedirect = vercelConfig.redirects.find((r) =>
      r.has.some((h) => h.value === "www.abineshu.dev"),
    );
    expect(wwwRedirect).toBeUndefined();
    for (const redirect of vercelConfig.redirects) {
      expect(redirect.destination).toBe("https://www.abineshu.dev/:path*");
    }
  });
});
