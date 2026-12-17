// Writes the finished page into dist/index.html so search engines and slow
// phones get real content straight away, not an empty page.
import fs from "node:fs";
import { render } from "../dist-ssr/entry-server.js";

// Styles go inside the page and the main font is announced early, which saves two trips to the server
const assets = fs.readdirSync("dist/assets");
const font = assets.find((f) => /^inter-latin-wght-normal.*\.woff2$/.test(f));
if (!font) throw new Error("main font not found");
const template = fs.readFileSync("dist/index.html", "utf8")
  .replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/, (_, file) =>
    `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />\n    <style>${fs.readFileSync(`dist/${file}`, "utf8")}</style>`);
if (!template.includes("<style>")) throw new Error("styles were not placed in the page");
if (!template.includes("<!--app-html-->")) throw new Error("app-html placeholder missing");
const fill = (html, url) => html.replace("<!--app-html-->", () => render(url));

fs.writeFileSync("dist/index.html", fill(template, "/"));

const esc = (t) => t.replace(/&/g, "&amp;");
const pages = [
  ["/privacy", "Privacy Policy | FusionFronts", "How FusionFronts collects, uses and protects the personal information you share through our website."],
  ["/terms", "Terms and Conditions | FusionFronts", "The terms that apply when you use the FusionFronts website."],
];
for (const [url, title, description] of pages) {
  const html = template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`)
    .replace(/(<link rel="canonical" href="[^"]*)\/"/, `$1${url}"`)
    .replace(/(<meta property="og:url" content="[^"]*)\/"/, `$1${url}"`);
  fs.writeFileSync(`dist${url}.html`, fill(html, url));
}

const notFound = template
  .replace(/<title>.*?<\/title>/s, "<title>Page not found | FusionFronts</title>")
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />')
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace(/\s*<script type="application\/ld\+json">.*?<\/script>/s, "");
fs.writeFileSync("dist/404.html", fill(notFound, "/404"));
fs.rmSync("dist-ssr", { recursive: true });
