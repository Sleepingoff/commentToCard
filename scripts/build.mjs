import { build } from "esbuild";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });

await build({
  entryPoints: ["src/code.ts"],
  bundle: true,
  platform: "browser",
  format: "iife",
  outfile: "dist/code.js",
});

await build({
  entryPoints: ["src/ui.ts"],
  bundle: true,
  platform: "browser",
  format: "iife",
  outfile: "dist/ui.js",
});

cpSync("ui.html", "dist/ui.html");

const html = readFileSync("dist/ui.html", "utf8");
const js = readFileSync("dist/ui.js", "utf8");
const scriptTag = '<script src="./ui.js"></script>';

writeFileSync(
  "dist/ui.html",
  html.includes(scriptTag)
    ? html.split(scriptTag).join(`<script>\n${js}\n</script>`)
    : html
);
