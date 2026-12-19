import assert from "node:assert/strict";
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import GlavnyLanding from "./GlavnyLanding";
import Bitrix24Landing from "./Bitrix24Landing";

const pages = [
  {
    file: "index.html",
    title: "odd — порядок в продажах от 2х дней",
    styles: ["./base.css", "./styles.css"],
    body: <GlavnyLanding />,
  },
  {
    file: "bitrix24/index.html",
    title: "Внедрение Битрикс24 для бизнеса — odd",
    styles: ["../base.css", "../styles.css", "./styles.css"],
    body: <Bitrix24Landing />,
  },
];

const root = new URL("../docs/", import.meta.url);
const check = process.argv.includes("--check");

for (const { file, title, styles, body } of pages) {
  const output = new URL(file, root);
  const html = "<!doctype html>\n" + renderToStaticMarkup(
    <html lang="ru">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        {styles.map((href) => <link key={href} rel="stylesheet" href={href} />)}
      </head>
      <body>{body}</body>
    </html>,
  ) + "\n";

  if (!check) {
    writeFileSync(output, html);
    console.log(`Built docs/${file}`);
    continue;
  }

  assert(readFileSync(output, "utf8") === html, `Run npm run build to update docs/${file}`);
  assert(!html.includes("<script"), `Unexpected JavaScript in ${file}`);
  assert.equal(html.match(/<h1\b/g)?.length, 1, `Expected one h1 in ${file}`);

  for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https:|mailto:|tel:)/.test(ref)) continue;
    if (ref.startsWith("#")) {
      assert(html.includes(`id="${ref.slice(1)}"`), `Missing ${ref} in ${file}`);
      continue;
    }
    const url = new URL(ref, output);
    assert(url.href.startsWith(root.href), `Link outside site: ${ref} in ${file}`);
    const target = url.pathname.endsWith("/") ? new URL("index.html", url) : url;
    assert(statSync(target).isFile(), `Missing ${ref} in ${file}`);
  }
  console.log(`Checked docs/${file}`);
}
