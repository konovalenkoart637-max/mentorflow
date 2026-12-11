import { copyFile, readFile, writeFile } from "node:fs/promises";
import { render } from "../.prerender/entry-server.js";

const file = new URL("../dist/index.html", import.meta.url);
const template = await readFile(file, "utf8");
const placeholder = '<div id="root"></div>';

if (!template.includes(placeholder)) {
    throw new Error("The generated HTML does not contain the React root.");
}

await writeFile(file, template.replace(placeholder, () => '<div id="root">' + render() + "</div>"));

await Promise.all(["sitemap.xml", "robots.txt"].map((name) =>
    copyFile(new URL(`../${name}`, import.meta.url), new URL(`../dist/${name}`, import.meta.url))
));
