import test from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { registry, registryMap } from "../src/registry/manifest/index.ts";
import { themes } from "../src/registry/strata/lib/tokens/index.ts";

import { dependencyClosure, sampleAssets, targetPath } from "../src/registry/manifest/transport.ts";
import { exampleFor } from "../src/registry/manifest/examples.ts";
import { batchAt, batchCount, collection, libraryOf, searchScore, rankedMatches } from "../src/site/lib/shelf.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "r");
const themesDir = path.join(outDir, "themes");

test("all manifest source files exist", () => {
  for (const item of registry) {
    assert.ok(item.files.length > 0, `${item.name} must declare at least one file`);
    for (const rel of item.files) {
      const abs = path.join(root, rel);
      assert.ok(fs.existsSync(abs), `missing source file for ${item.name}: ${rel}`);
    }
  }
});

test("Kiln registry and AI index publish the same catalog", () => {
  const regJson = JSON.parse(fs.readFileSync(path.join(outDir, "registry.json"), "utf8"));
  const aiJson = JSON.parse(fs.readFileSync(path.join(outDir, "ai-index.json"), "utf8"));

  assert.equal(regJson.name, "kiln");
  assert.equal(aiJson.name, "Kiln Design System");
  assert.deepEqual(regJson.items, aiJson.items);
  assert.equal(regJson.items.length, registry.length, "registry.json item count mismatch");
  assert.equal(aiJson.items.length, registry.length, "ai-index.json item count mismatch");
  assert.equal(aiJson.themes.length, themes.length, "ai-index.json theme count mismatch");
});

test("Kiln entry points use the existing brand assets and document every command", () => {
  const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");
  const entry = read("index.html");
  const readme = read("README.md");
  assert.match(entry, /<title>Kiln\b/);
  assert.match(entry, /name="description" content="Kiln\b/);
  assert.ok(entry.includes('href="/brand/kiln/kiln-favicon.svg"'));
  assert.ok(readme.includes("public/brand/kiln/kiln-icon-dark.svg"));
  assert.doesNotMatch(readme, /127\.0\.0\.1|exports\/[^\s)]+\.zip/i);
  for (const asset of ["favicon", "mark-light", "mark-dark", "icon-light", "icon-dark"]) {
    assert.match(read(`public/brand/kiln/kiln-${asset}.svg`), /<svg\b/);
  }
  for (const script of Object.keys(JSON.parse(read("package.json")).scripts)) {
    assert.ok(readme.includes("`pnpm " + script + "`"), "Missing script in README: " + script);
  }
});

test("exported registry items rewrite internal imports, declare strata-css, and have unique targets", () => {
  const styledKinds = new Set(["ui", "background", "motion", "block"]);

  for (const item of registry) {
    const filePath = path.join(outDir, `${item.name}.json`);
    assert.ok(fs.existsSync(filePath), `missing exported bundle: ${item.name}.json`);
    const payload = JSON.parse(fs.readFileSync(filePath, "utf8"));

    assert.equal(payload.name, item.name);
    assert.ok(Array.isArray(payload.files) && payload.files.length === item.files.length);

    if (styledKinds.has(item.kind)) {
      assert.ok(
        payload.registryDependencies.includes("strata-css"),
        `${item.name} (${item.kind}) must include "strata-css" in registryDependencies`,
      );
    }

    const targets = new Set<string>();
    for (const file of payload.files) {
      assert.ok(file.target && typeof file.target === "string", `${item.name} file missing target`);
      assert.ok(!targets.has(file.target), `${item.name} has duplicate target path: ${file.target}`);
      targets.add(file.target);

      assert.ok(
        !file.content.includes("@/registry/strata/"),
        `${item.name} (${file.target}) still contains internal "@/registry/strata/" import`,
      );
    }
  }
});

test("Kiln theme exports identify the generator and point to the published CSS", () => {
  for (const theme of themes) {
    for (const ext of [".css", ".tokens.json", ".DESIGN.md"]) {
      const p = path.join(themesDir, `${theme.id}${ext}`);
      assert.ok(fs.existsSync(p), `missing theme export: ${theme.id}${ext}`);
      const content = fs.readFileSync(p, "utf8");
      assert.ok(content.trim().length > 50, `theme export looks empty: ${theme.id}${ext}`);
      assert.ok(content.includes("Kiln"), `missing brand: ${theme.id}${ext}`);
      if (ext === ".tokens.json") assert.equal(JSON.parse(content).meta.generator, "Kiln");
      if (ext === ".DESIGN.md") assert.ok(content.includes(`${theme.id}.css`));
    }
  }

  const llms = fs.readFileSync(path.join(root, "public", "llms.txt"), "utf8");
  assert.match(llms, /^# Kiln Design System/);
  for (const theme of themes) {
    assert.ok(llms.includes(`\`${theme.id}\``), `llms.txt missing theme ${theme.id}`);
  }
});

test("only selected demos are public and dependency filters distinguish design references", () => {
  for (const key of ["tabs","accordion","breadcrumb","pagination","sidebar","art-fold","folio-menu","note-pad","cursor-grid"]) {
    assert.equal(registryMap[key],undefined);
    assert(!fs.existsSync(path.join(outDir,key+".json")), "leftover public endpoint for "+key);
  }
  for (const item of collection) {
    assert.equal(sampleAssets(item).length,0);
    const published = JSON.parse(fs.readFileSync(path.join(outDir,item.name+".json"),"utf8"));
    assert(!published.files.some((f:{content:string})=>f.content.includes("/gallery/")),item.name);
  }
  assert.equal(libraryOf(registryMap["foundry-menu"]),undefined);
  assert.equal(libraryOf(registryMap["split-bill"])?.name,"NumberFlow");
});

test("gallery batches cover every visible item once before wrapping", () => {
  const expected = registry.filter(i => ["ui", "motion", "block", "background"].includes(i.kind));
  const names = Array.from({length:batchCount}, (_,n) => {
    const batch = batchAt(n);
    return batch.items.slice(0,batch.size).map(i=>i.name);
  }).flat();
  assert.equal(names.length, expected.length);
  assert.deepEqual(names.sort(), expected.map(i=>i.name).sort());
  assert.equal(batchAt(batchCount).items[0], collection[0]);
  assert.equal(batchAt(Number.NaN).batch,0);
});

test("all standalone sources have unique targets and complete examples", () => {
  const targets = new Set<string>();
  assert.equal(Object.keys(registryMap).length, registry.length);
  for (const item of registry) {
    for (const file of item.files) {
      const target = targetPath(file,item.kind);
      assert(!targets.has(target), "duplicate exported file "+target);
      targets.add(target);
    }
  }
  for (const item of collection) {
    const payload = JSON.parse(fs.readFileSync(path.join(outDir, item.name+".json"),"utf8"));
    for (const lang of ["zh","en"] as const) {
      const example = exampleFor(item,{},lang);
      assert(example.includes("export default function Example()"),item.name+" is missing usage");
      assert(!example.includes("@/registry/"),item.name+" exposes a private path");
    }
    assert.equal(payload.meta.usage,exampleFor(item));
    assert(!!item.controls?.length || !item.showcase, item.name+" needs a working control");
    const assets = [...new Set(dependencyClosure([item],registryMap).flatMap(sampleAssets))];
    assert.deepEqual(payload.meta.assets,assets);
    for (const url of assets) {
      const buf = fs.readFileSync(path.join(root,"public",url));
      assert.equal(buf.toString("ascii",8,12),"WEBP",item.name+" is missing "+url);
    }
  }
});

test("local edits are escaped and survive in copied examples", () => {
  const text = 'a <b> "c" \\ 新名字 {this}';
  const snippet = exampleFor(registryMap["product-card"],{name:text, price:"¥ 289"});
  assert(snippet.includes("name={"+JSON.stringify(text)+"}"));
  assert(snippet.includes('price={"¥ 289"}'));
  assert(exampleFor(registryMap["focus-timer"],{minutes:45}).includes("minutes={45}"));
  assert(exampleFor(registryMap["project-menu"],{showPreview:false}).includes("showPreview={false}"));
  assert(exampleFor(registryMap["cover-reel"],{label:"North"}).includes('label={"North"}'));
});

test("gallery and command menu prefer direct library and title matches", () => {
  assert.equal(searchScore("theme 主题 Brutal", "Embla"), 0);
  assert.equal(searchScore("empty-state", "Embla"), 0);
  assert.equal(rankedMatches(collection,"Embla")[0].name, "cover-reel");
  assert.equal(rankedMatches(collection,"react day picker")[0].name, "range-calendar");
  assert.equal(rankedMatches(collection,"图像 compare")[0].name, "image-compare");
  assert.equal(rankedMatches(collection,"个人 博客")[0].kind, "block");
  assert.deepEqual(rankedMatches(collection,"台灯").map(i=>i.name),["lamp-store","product-card"]);
  assert.equal(rankedMatches(collection,"_unlikely_search_123").length,0);
});
