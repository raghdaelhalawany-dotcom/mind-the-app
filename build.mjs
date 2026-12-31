// Builds one self-contained page: index.html. It loads nothing from other websites.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const js = await build({
  entryPoints: ["main.jsx"], bundle: true, minify: true, write: false,
  define: { "process.env.NODE_ENV": '"production"' },
});
execFileSync(process.execPath, ["node_modules/tailwindcss/lib/cli.js", "-i", "style.css", "-o", "style.build.css", "--content", "*.jsx", "--minify"], { stdio: "inherit" });
const css = readFileSync("style.build.css", "utf8");
rmSync("style.build.css");
const script = js.outputFiles[0].text.replaceAll("</script", "<\\/script");
writeFileSync("index.html", `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mind the App demo</title><style>${css}</style></head><body><div id="root"></div><script>${script}</script></body></html>`);
