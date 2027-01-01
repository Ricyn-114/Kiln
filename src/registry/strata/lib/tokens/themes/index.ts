import type { ThemeConfig } from "../types";
import { paper } from "./paper";
import { graphite } from "./graphite";
import { aurora } from "./aurora";
import { brutal, terminal } from "./brutal-terminal";
import { clay, swiss } from "./clay-swiss";
import { noir, retro, moss } from "./noir-retro-moss";

export { paper, graphite, aurora, brutal, terminal, clay, swiss, noir, retro, moss };

/** Built-in themes, in display order. */
export const themes: ThemeConfig[] = [paper, graphite, aurora, swiss, brutal, terminal, noir, moss, clay, retro];

export const themeMap: Record<string, ThemeConfig> = Object.fromEntries(themes.map((t) => [t.id, t]));
