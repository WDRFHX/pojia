import { cp, readFile, rm, stat } from "node:fs/promises";

const source = new URL("./public/", import.meta.url);
const output = new URL("./dist/", import.meta.url);
const html = await readFile(new URL("index.html", source), "utf8");
const files = new Set(["404.html", "home-preview.jpg", "model-preview.webp", "entry-preview.webp", "ASSETS.txt", "THIRD-PARTY-LICENSES.txt"]);
for (const [, path] of html.matchAll(/(?:src|href)="\/([^"]+)"/g)) {
  files.add(path);
}
if (![...files].some(path => path.endsWith(".js"))) {
  throw new Error("Missing application entry point in index.html");
}
for (const path of files) {
  const entry = await stat(new URL(path, source));
  if (!entry.isFile() || !entry.size) throw new Error("Invalid asset " + path);
}

await rm(output, { force: true, recursive: true });
await cp(source, output, { recursive: true });
