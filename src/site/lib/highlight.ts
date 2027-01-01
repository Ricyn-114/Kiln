import type { HighlighterCore } from "shiki/core";

let highlighterPromise: Promise<HighlighterCore> | null = null;

async function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = Promise.all([
      import("shiki/core"),
      import("shiki/engine/javascript"),
      import("shiki/themes/github-light.mjs"),
      import("shiki/themes/github-dark-dimmed.mjs"),
      import("shiki/langs/tsx.mjs"),
      import("shiki/langs/ts.mjs"),
      import("shiki/langs/css.mjs"),
      import("shiki/langs/json.mjs"),
      import("shiki/langs/markdown.mjs"),
      import("shiki/langs/bash.mjs"),
    ]).then(([{ createHighlighterCore }, { createJavaScriptRegexEngine }, light, dark, tsx, ts, css, json, md, bash]) =>
      createHighlighterCore({
        themes: [light.default, dark.default],
        langs: [tsx.default, ts.default, css.default, json.default, md.default, bash.default],
        engine: createJavaScriptRegexEngine(),
      }),
    );
  }
  return highlighterPromise;
}

export type CodeLang = "tsx" | "ts" | "css" | "json" | "markdown" | "bash";

export async function highlightCode(code: string, lang: CodeLang = "tsx"): Promise<string> {
  const hl = await getHighlighter();
  return hl.codeToHtml(code, {
    lang,
    themes: {
      light: "github-light",
      dark: "github-dark-dimmed",
    },
    defaultColor: false,
  });
}

export function guessLang(filename: string): CodeLang {
  if (filename.endsWith(".css")) return "css";
  if (filename.endsWith(".json")) return "json";
  if (filename.endsWith(".md")) return "markdown";
  if (filename.endsWith(".sh") || filename.endsWith(".bash")) return "bash";
  if (filename.endsWith(".ts")) return "ts";
  return "tsx";
}
