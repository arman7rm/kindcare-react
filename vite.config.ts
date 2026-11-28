import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { copyFileSync, readFileSync, writeFileSync } from "fs";
import { PAGES, pageUrl, type PageMeta } from "./src/content/pages";

const escapeAttr = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/** Replaces one tag's value in the built index.html; fails the build if the tag is missing. */
const replaceTag = (html: string, pattern: RegExp, value: string) => {
  if (!pattern.test(html)) {
    throw new Error(`page html: no match for ${pattern} in dist/index.html`);
  }
  return html.replace(pattern, (_match, before: string, after: string) => {
    return before + escapeAttr(value) + after;
  });
};

/** The SPA shell with this page's title, description, canonical and og tags. */
const pageHtml = (shell: string, path: string, page: PageMeta) => {
  const url = pageUrl(path);
  let html = shell;
  html = replaceTag(html, /(<title>)[^<]*(<\/title>)/, page.title);
  html = replaceTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, page.description);
  html = replaceTag(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, url);
  html = replaceTag(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, page.title);
  html = replaceTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, page.description);
  html = replaceTag(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, url);
  return html;
};

export default defineConfig({
  base: "/",
  plugins: [tailwindcss(), react()],
  build: {
    rollupOptions: {
      plugins: [
        {
          name: "generate-pages",
          closeBundle() {
            writeFileSync("dist/CNAME", "www.meetkindcare.com");

            // GitHub Pages serves /services from services.html with HTTP 200.
            // Without these files every deep link fell through to 404.html and
            // was served with HTTP 404, which Google Ads and Search treat as a
            // broken page even though the app renders.
            const shell = readFileSync("dist/index.html", "utf8");
            for (const [path, page] of Object.entries(PAGES)) {
              if (path === "/") continue;
              writeFileSync(`dist${path}.html`, pageHtml(shell, path, page));
            }

            // Unknown paths still get the SPA shell (which shows the NotFound
            // page) with a real 404 status.
            copyFileSync("dist/index.html", "dist/404.html");
          },
        },
      ],
    },
  },
});
