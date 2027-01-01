/**
 * Registry manifest types.
 *
 * The manifest is plain data (no React) so it can be read by the site, by
 * `scripts/build-registry.ts` (which emits shadcn-compatible JSON + an AI index)
 * and by AI agents directly.
 */

export type ItemKind = "ui" | "background" | "motion" | "block" | "lib" | "hook" | "style";

export type Control =
  | { name: string; label?: string; type: "number"; min: number; max: number; step?: number; default: number; unit?: string }
  | { name: string; label?: string; type: "boolean"; default: boolean }
  | { name: string; label?: string; type: "color"; default: string }
  | { name: string; label?: string; type: "select"; options: string[]; default: string }
  | { name: string; label?: string; type: "text"; default: string };

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface Credit {
  /** Project the work is adapted from or inspired by. */
  name: string;
  url: string;
  license: string;
  /** "adapted" = derived source (license notice kept); "inspired" = visual reference only, original code. */
  relation: "adapted" | "inspired" | "uses";
  note?: string;
}

export interface RegistryItem {
  /** Unique kebab-case id across the whole registry (also the install name). */
  name: string;
  kind: ItemKind;
  title: string;
  /** One or two sentences: what it is and when to use it. */
  description: string;
  /** Grouping inside its kind, e.g. "Inputs", "Overlays", "Canvas". */
  category: string;
  tags?: string[];
  /** Source files relative to the repo root. First file is the entry. */
  files: string[];
  /** Live, self-contained designs with their own presentation and sample data. */
  showcase?: boolean;
  /** Full page composition that owns the frame and layout. */
  standalonePage?: boolean;
  documentTitle?: string;
  /** Public asset paths used by the default example. */
  assets?: string[];
  /** npm packages required at runtime. */
  dependencies?: string[];
  /** Other registry items this depends on (by name). */
  registryDependencies?: string[];
  /** Playground controls. Values are passed as props to the demo. */
  controls?: Control[];
  /** Public API of the main export. */
  props?: PropDoc[];
  /** Minimal usage snippet. */
  usage?: string;
  exampleProps?: string;
  /** Accessibility notes. */
  a11y?: string;
  credits?: Credit[];
  status?: "stable" | "beta" | "new";
  /** Relative runtime cost — mainly for backgrounds and motion. */
  cost?: "light" | "medium" | "heavy";
  /** Names of exported symbols from the entry file. */
  exports?: string[];
}
