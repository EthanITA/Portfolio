import { rm } from "node:fs/promises";
import { join } from "node:path";

import tailwindcss from "@tailwindcss/vite";
import tailwindAutoReference from "vite-plugin-vue-tailwind-auto-reference";

import { cv } from "./app/utils/site/cv.ts";
import { links } from "./app/utils/site/links.ts";
import { type PageSeo, seo } from "./app/utils/site/seo.ts";

const markdown = (page: PageSeo): { title: string; href: string; description: string } => ({
  title: page.name,
  href: `${links.site}${page.path}.md`,
  description: page.description,
});

const jobs = [...cv.experience, ...cv.work].map(({ org, title, when }) => `- ${title}, ${org}, ${when}`).join("\n");

// Runs before first paint, so stops wait for the drop only when one will come, and gives up if the app never starts.
const headScript = `(function(){var d=document.documentElement;d.dataset.motion=matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on";setTimeout(function(){if(!("ready" in d.dataset))d.dataset.motion="off"},3000)})()`;

const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
];

export default defineNuxtConfig({
  aiReady: {
    contentSignal: { aiInput: true, aiTrain: true, search: true },
    mdreamOptions: { filter: { exclude: ["[aria-hidden]", "[data-example]", ".turn"] } },
    llmsTxt: {
      notes: [
        "I build AI products end to end. Agents write a lot of my code, and nothing goes out under my name that I can't explain.",
        "Software engineer at Klarna, AI product engineer at Moneyfarm, and the maker of Sidecar and AI Shell.",
        "I take on freelance work: web apps, built with a team of AI agents that I run in Sidecar.",
        `Work:\n\n${jobs}`,
      ].join("\n\n"),
      pages: false,
      sections: [
        {
          title: "Sidecar and AI Shell",
          links: [
            {
              title: "Sidecar",
              href: links.sidecar,
              description:
                "Sidecar is a desktop app for macOS that runs many Claude Code agents at once. A lead splits the work, a team builds it, and they come to you only for an answer or a sign-off.",
            },
            { title: "Sidecar on GitHub", href: links.sidecarSource, description: "Open source, MIT." },
            markdown(seo.shell),
          ],
        },
        {
          title: "Marco Dong",
          links: [
            ...[seo.how, seo.about, seo.cv, seo.sage].map(markdown),
            { title: "Download PDF", href: `${links.site}/marco-dong-cv.pdf`, description: seo.cv.description },
          ],
        },
        {
          title: "Contact",
          links: [
            { title: "LinkedIn", href: links.linkedin, description: "LinkedIn is the fastest way to reach me." },
            { title: "GitHub", href: links.github },
          ],
        },
      ],
    },
  },
  app: {
    head: {
      htmlAttrs: { "data-theme": "dark" },
      meta: [{ name: "color-scheme", content: "dark" }],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
        { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/Geist-400.woff2", crossorigin: "" },
        { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/Geist-500.woff2", crossorigin: "" },
      ],
      script: [{ innerHTML: headScript, tagPriority: "critical" }],
    },
  },
  build: { transpile: ["@cela/design"] },
  compatibilityDate: "latest",
  css: ["~/assets/css/main.css"],
  devtools: { enabled: false },
  experimental: { prerenderErrorPages: true, viewTransition: true },
  // The CV links madong.me absolutely on purpose: the printed PDF has no page origin to resolve "/" against.
  linkChecker: { failOnError: true, skipInspections: ["absolute-site-urls"] },
  hooks: {
    // Vite writes its build manifest into the public root, and it maps the module graph down to local store paths.
    "nitro:build:public-assets": (nitro) => rm(join(nitro.options.output.publicDir, "manifest.json"), { force: true }),
    // @nuxtjs/robots pushes a noindex onto /404.html as if it were a client-only shell, but the prerendered error page carries its own.
    "nitro:init": (nitro) => {
      nitro.hooks.hook("prerender:generate", (route) => {
        if (route.route === "/404.html") route.contents = route.contents?.replace(/<meta name="robots" content="[^"]*" \/>/, "");
      });
    },
  },
  modules: ["@nuxtjs/seo"],
  nitro: {
    cloudflare: {
      // A config written by the build replaces the variables and the AI binding that are set in Cloudflare's dashboard.
      deployConfig: false,
      // Every page is a file, so only the API wakes the server, and the rules in _redirects keep working.
      pages: { defaultRoutes: false, routes: { include: ["/api/*"] } },
    },
    // Cloudflare Pages answers a folder index with a 308 to its trailing slash, and every canonical is slashless.
    prerender: {
      autoSubfolderIndex: false,
      crawlLinks: true,
      routes: ["/", "/404.html", "/robots.txt", "/sitemap.xml"],
    },
  },
  ogImage: { defaults: { height: 630, width: 1200 }, zeroRuntime: true },
  routeRules: { "/404.html": { robots: false } },
  robots: {
    groups: [{ allow: ["/"], userAgent: aiCrawlers }],
  },
  schemaOrg: {
    identity: {
      type: "Person",
      name: "Marco Dong",
      jobTitle: "AI Product Engineer",
      description: seo.home.description,
      url: links.site,
      address: { "@type": "PostalAddress", addressLocality: "Milan", addressCountry: "IT" },
      sameAs: [links.linkedin, links.github],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "University of Bologna" },
        { "@type": "CollegeOrUniversity", name: "Bologna Business School" },
      ],
      worksFor: [
        { "@type": "Organization", name: "Moneyfarm", url: "https://www.moneyfarm.com" },
        { "@type": "Organization", name: "Klarna", url: "https://www.klarna.com" },
        { "@type": "Organization", name: "Cela", url: links.cela },
      ],
      knowsAbout: cv.skills.flatMap(({ group, items }) => (group === "Spoken" ? [] : items)),
      knowsLanguage: ["it", "en"],
    },
  },
  // A static deploy gains nothing from its service worker, and Nuxt already reloads on a missing chunk.
  skewProtection: { enabled: false },
  site: {
    url: links.site,
    name: "Marco Dong",
    description: seo.home.description,
    defaultLocale: "en",
    separator: "·",
  },
  // Prerendered at build so crawlers and AI agents read real HTML; nothing renders on a server at runtime.
  ssr: true,
  typescript: { strict: true },
  vite: { plugins: [tailwindAutoReference(["./assets/css/main.css"]), tailwindcss()] },
});
