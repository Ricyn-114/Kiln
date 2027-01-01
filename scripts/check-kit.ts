import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { zipSync, unzipSync } from "fflate";
import { itemZh } from "../src/site/i18n/catalog-zh.ts";
import { registry, type RegistryItem } from "../src/registry/manifest/index.ts";
import { createKit, type KitFiles } from "../src/registry/manifest/kit.ts";
import { exampleFor } from "../src/registry/manifest/examples.ts";
import { themes } from "../src/registry/strata/lib/tokens/index.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file: string) => fs.readFileSync(path.join(root,file),"utf8");
const pkg = JSON.parse(read("package.json"));
const io: KitFiles = {
  titlesZh:itemZh,
  versions:{...pkg.dependencies,...pkg.devDependencies},
  source:async file => read(file),
  preview:async name => {
    const file = "src/demos/shelf/"+name+".tsx";
    return fs.existsSync(path.join(root,file)) ? read(file) : undefined;
  },
  asset:async url => fs.readFileSync(path.join(root,"public",url)),
  license:read("LICENSE"), notices:read("THIRD_PARTY_NOTICES.md"),
};
const all = registry.filter(item=>["ui","block","background","motion"].includes(item.kind));
const theme = themes.find(t=>t.id==="graphite")!;

function checkImports(files: Record<string, Uint8Array>, selected: string) {
  const decode = (key:string) => new TextDecoder().decode(files[key]);
  const pkg = JSON.parse(decode("package.json"));
  for (const name of Object.keys(files).filter(key=>/^src\/.*\.tsx?$/.test(key))) {
    const source = decode(name);
    for (const [,spec] of source.matchAll(/\bfrom\s+["']([^"']+)["']/g)) {
      const local = spec.startsWith("@/") ? spec.replace("@/","src/") :
        spec.startsWith(".") ? path.posix.join(path.posix.dirname(name),spec) : null;
      if (local) {
        assert(["",".tsx",".ts","/index.ts","/index.tsx"].some(ext=>files[local+ext]),selected+" · "+name+" missing "+local);
      } else {
        const dep = spec.split("/").slice(0,spec.startsWith("@") ? 2 : 1).join("/");
        assert(pkg.dependencies[dep],selected+" · "+name+" missing "+dep);
      }
    }
    for (const [url] of source.matchAll(/\/gallery\/[\w-]+\.webp/g)) {
      assert(files["public"+url],selected+" · missing "+url);
    }
  }
}

const stage = path.resolve(root, "node_modules/.cache/strata-check");
fs.mkdirSync(stage, { recursive:true });
const workspace = fs.mkdtempSync(path.join(stage,"check-"));

async function check(items: RegistryItem[], label: string, exportName?: string) {
  const kit = await createKit({items, theme, mode:"light",lang:"zh"},io);
  const zip = zipSync(kit,{level:4});
  const files = unzipSync(zip);
  const contents = (name: string) => new TextDecoder().decode(files[name]);
  assert.equal(JSON.parse(contents("package.json")).name, "kiln-selection");
  assert.match(contents("README.md"), /^# Kiln\b/);
  assert.match(contents("DESIGN.md"), /\*\*Kiln\*\*/);
  assert.ok(contents("DESIGN.md").includes("`theme.css`") && files["src/styles/theme.css"]);
  if (items.length > 1) {
    assert.ok(contents("index.html").includes("<title>Kiln Starter Kit</title>"));
    const favicon = "public/brand/kiln/kiln-favicon.svg";
    assert.equal(contents(favicon), read(favicon));
  }
  const folder = path.join(workspace,label);
  fs.mkdirSync(folder,{recursive:true});
  checkImports(files,label);
  for (const [key,contents] of Object.entries(files)) {
    const abs = path.resolve(folder,key);
    assert(abs.startsWith(folder+path.sep));
    fs.mkdirSync(path.dirname(abs),{recursive:true});
    fs.writeFileSync(abs,contents);
  }
  console.log(label,items.length,"components",Object.keys(files).length,"files",zip.length,"bytes");
  if (label==="all") {
    for (const item of items) {
      const values = Object.fromEntries((item.controls ?? []).map(c => [
        c.name, c.type==="select" ? c.options.at(-1) : c.type==="boolean" ? !c.default :
          c.type==="number" ? c.max : c.type==="text" ? 'A "quoted" <title> {next} 中' : c.default,
      ]));
      fs.writeFileSync(path.join(folder,"src/examples",item.name+"-en.tsx"),exampleFor(item, values, "en"));
    }
  }
  const run = (bin: string, args: string[]) => {
    const result = spawnSync(process.execPath,[path.join(root,"node_modules",bin),...args],{
      cwd:folder, windowsHide:true, encoding:"utf8", timeout:120_000,
    });
    if (result.status !== 0) throw new Error(result.stdout+"\n"+result.stderr+"\n"+(result.error ?? ""));
    console.log(result.stdout.split("\n").slice(-3).join("\n"));
  };
  run("typescript/bin/tsc", ["--noEmit","-p","tsconfig.json"]);
  run("vite/bin/vite.js", ["build"]);
  if (exportName && process.argv.includes("--export")) {
    fs.mkdirSync(path.join(root,"exports"),{recursive:true});
    fs.writeFileSync(path.join(root,"exports",exportName+".zip"),zip);
  }
}

try {
  if (process.argv.includes("--arrivals")) {
    await check(all.filter(i=>i.tags?.includes("new arrivals")), "arrivals", "Kiln-Arrivals");
  } else {
    for (const item of all) {
      const kit = await createKit({items:[item], theme, mode:"light", lang:"zh"}, io);
      checkImports(kit,item.name);
      const model = JSON.parse(new TextDecoder().decode(kit["selection.json"]));
      for (const asset of model.items[0].assets) assert(kit["public"+asset], "Missing asset for "+item.name);
      assert.equal(model.items[0].title, itemZh[item.name]?.title || item.title);
      if (item.standalonePage) assert(!new TextDecoder().decode(kit["src/main.tsx"]).includes("starter-head"));
    }
    const slider = all.find(item=>item.name==="slider")!;
    const custom = await createKit({items:[slider], theme, mode:"light", lang:"zh", values:{step:7}}, io);
    const decode = (name:string) => new TextDecoder().decode(custom[name]);
    assert(decode("src/main.tsx").includes("const [simple, setSimple] = useState(true)"));
    assert(decode("src/main.tsx").includes(itemZh.slider.title));
    assert(decode("src/examples/slider.tsx").includes("step={7}"));
    assert.equal(JSON.parse(decode("selection.json")).items[0].values.step,7);
    const defaultKit = await createKit({items:[slider], theme, mode:"light", lang:"en"}, io);
    const defaultApp = new TextDecoder().decode(defaultKit["src/main.tsx"]);
    assert(defaultApp.includes("const [simple, setSimple] = useState(false)"));
    assert(defaultApp.includes(JSON.stringify(slider.title)));
    const picked = [slider, all.find(item=>item.name==="price-range")!];
    const mixed = await createKit({items:picked, theme, mode:"dark", lang:"en"}, io);
    checkImports(mixed,"mixed selection");
    const selection = JSON.parse(new TextDecoder().decode(mixed["selection.json"]));
    assert.equal(selection.theme, theme.id);
    assert.equal(selection.mode, "dark");
    assert.deepEqual(selection.items.map((i:{name:string})=>i.name),picked.map(i=>i.name));
    assert.equal(selection.dependencies.filter((name:string)=>name==="strata-css").length, 1);
    assert.match(new TextDecoder().decode(mixed["DESIGN.md"]), /\*\*Kiln\*\*/);
    assert.ok(!mixed["src/examples/image-compare.tsx"]);
    console.log("Two selected items and their shared dependencies verified in dark mode.");
    console.log("Standalone imports, assets, localized titles and custom controls verified:",all.length);
    await check(all,"all","Kiln-Collection");
    await check(all.filter(i=>i.showcase),"studio","Kiln-Starter");
    for (const page of all.filter(i=>i.standalonePage)) {
      await check([page],page.name,"Kiln-"+page.name);
    }
  }
} finally {
  const safe = fs.realpathSync(workspace);
  assert.equal(path.dirname(safe),fs.realpathSync(stage));
  assert(/^check-[a-z0-9]+$/i.test(path.basename(safe)));
  fs.rmSync(safe,{recursive:true,force:true});
}
