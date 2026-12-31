// Builds one self-contained page: dist/index.html. It loads nothing from other websites.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

mkdirSync("dist", { recursive: true });
const js = await build({
  entryPoints: ["src/main.jsx"], bundle: true, minify: true, write: false,
  define: { "process.env.NODE_ENV": '"production"' },
});
execFileSync(process.execPath, ["node_modules/tailwindcss/lib/cli.js", "-i", "src/style.css", "-o", "dist/style.css", "--content", "src/*.jsx", "--minify"], { stdio: "inherit" });
const css = readFileSync("dist/style.css", "utf8");
const script = js.outputFiles[0].text.replaceAll("</script", "<\\/script");
writeFileSync("dist/index.html", `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mind the App demo</title><style>${css}</style></head><body><div id="root"></div><script>${script}</script></body></html>`);
