import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Mode, ThemeConfig } from "@/registry/strata/lib/tokens";
import { themeMap, themes } from "@/registry/strata/lib/tokens";

export type ModePref = Mode | "system";
export type Lang = "zh" | "en";

interface PrefsState {
  lang: Lang;
  themeId: string;
  mode: ModePref;
  wideCards: boolean;
  setWideCards: (wide: boolean) => void;
  reduceMotion: boolean;
  favorites: string[];
  customThemes: ThemeConfig[];
  recent: string[];
  hidden: string[];
  setHidden: (name:string, hidden:boolean)=>void;
  compactNav: boolean;
  setCompactNav: (compactNav:boolean)=>void;
  setLang: (lang: Lang) => void;
  setTheme: (id: string) => void;
  setMode: (mode: ModePref) => void;
  setReduceMotion: (v: boolean) => void;
  toggleFavorite: (name: string) => void;
  pushRecent: (name: string) => void;
  saveCustomTheme: (theme: ThemeConfig) => void;
  deleteCustomTheme: (id: string) => void;
}

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      lang: "zh",
      themeId: "paper",
      mode: "light",
      wideCards: false,
      setWideCards: (wideCards) => set({ wideCards }),
      reduceMotion: false,
      favorites: [],
      customThemes: [],
      recent: [],
      hidden: [],
      setHidden: (name,hidden)=>set(s=>({hidden:hidden
        ? [...new Set([name,...s.hidden])] : s.hidden.filter(id=>id!==name)})),
      compactNav:false,
      setCompactNav:compactNav=>set({compactNav}),
      setLang: (lang) => set({ lang }),
      setTheme: (themeId) => set({ themeId }),
      setMode: (mode) => set({ mode }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
      toggleFavorite: (name) =>
        set((s) => ({
          favorites: s.favorites.includes(name) ? s.favorites.filter((f) => f !== name) : [name, ...s.favorites],
        })),
      pushRecent: (name) => set((s) => ({ recent: [name, ...s.recent.filter((r) => r !== name)].slice(0, 36) })),
      saveCustomTheme: (theme) =>
        set((s) => ({ customThemes: [theme, ...s.customThemes.filter((t) => t.id !== theme.id)] })),
      deleteCustomTheme: (id) =>
        set((s) => ({
          customThemes: s.customThemes.filter((t) => t.id !== id),
          themeId: s.themeId === id ? "paper" : s.themeId,
        })),
    }),
    {
      name: "strata:prefs",
      version: 2,
      migrate: (persistedState: unknown, version: number) => {
        const state = (persistedState ?? {}) as Partial<PrefsState>;
        if (version < 2) {
          const isOldDefault =
            (!state.themeId || state.themeId === "paper") &&
            (!state.mode || state.mode === "system");
          return {
            ...state,
            lang: state.lang ?? "zh",
            themeId: isOldDefault ? "graphite" : state.themeId,
            mode: isOldDefault ? "dark" : state.mode,
          };
        }
        return state;
      },
    },
  ),
);

/** All themes available to the site: built-ins followed by saved custom themes. */
export function useAllThemes() {
  const custom = usePrefs((s) => s.customThemes);
  return custom.length ? [...themes, ...custom] : themes;
}

export function useTheme(id?: string) {
  const custom = usePrefs((s) => s.customThemes);
  const themeId = usePrefs((s) => s.themeId);
  const key = id ?? themeId;
  return themeMap[key] ?? custom.find((t) => t.id === key) ?? themes[0];
}

function systemMode(): Mode {
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribeSystemMode(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const noSubscription = () => () => {};

/** Keep logos, swatches and mounted specimens in sync with the shell. */
export function useResolvedMode(): Mode {
  const mode = usePrefs((s) => s.mode);
  const system = useSyncExternalStore(mode === "system" ? subscribeSystemMode : noSubscription, systemMode);
  return mode === "system" ? system : mode;
}
