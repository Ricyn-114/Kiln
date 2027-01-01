import { fonts } from "./fonts";
import { colorVars, elevationVars, pressVars, structureVars, themeToCss } from "./engine";
import type { ColorSet, ThemeConfig } from "./types";

/* -------------------------------------------------------------------------- */
/* Design Tokens JSON (W3C DTCG format)                                       */
/* -------------------------------------------------------------------------- */

const colorDescriptions: Record<keyof ColorSet, string> = {
  bg: "App canvas, the furthest-back layer",
  surface: "Cards, panels, sidebars",
  surface2: "Recessed wells, hover fills, secondary panels",
  overlay: "Popovers, menus, dialogs, toasts",
  fg: "Primary text",
  fgMuted: "Secondary text",
  fgSubtle: "Tertiary text, placeholders, disabled",
  border: "Default hairlines and dividers",
  borderStrong: "Emphasized borders, input outlines, rules",
  accent: "Primary actions, selection, focus",
  accentFg: "Text/icons on accent fills",
  accentInk: "Accent-colored text on bg",
  accent2: "Supporting hue for charts and highlights",
  success: "Positive status",
  warning: "Cautionary status",
  danger: "Destructive / error status",
  info: "Neutral informational status",
  scrim: "Modal backdrop",
};

export function themeToTokens(theme: ThemeConfig) {
  const color = (set: ColorSet) =>
    Object.fromEntries(
      Object.entries(set).map(([k, v]) => [
        k,
        { $type: "color", $value: v, $description: colorDescriptions[k as keyof ColorSet] },
      ]),
    );
  const s = structureVars(theme);
  const t = theme.typography;
  const dim = (v: string) => ({ $type: "dimension", $value: v });
  return {
    $schema: "https://design-tokens.github.io/community-group/format/",
    $description: `${theme.name} — ${theme.tagline}`,
    meta: {
      id: theme.id,
      name: theme.name,
      description: theme.description,
      principles: theme.principles,
      defaultMode: theme.defaultMode,
      generator: "Kiln",
    },
    color: { light: color(theme.colors.light), dark: color(theme.colors.dark) },
    font: {
      sans: { $type: "fontFamily", $value: fonts[t.sans].stack, package: fonts[t.sans].pkg },
      display: { $type: "fontFamily", $value: fonts[t.display].stack, package: fonts[t.display].pkg },
      mono: { $type: "fontFamily", $value: fonts[t.mono].stack, package: fonts[t.mono].pkg },
      weight: {
        body: { $type: "fontWeight", $value: t.bodyWeight },
        display: { $type: "fontWeight", $value: t.displayWeight },
      },
      tracking: { display: dim(`${t.displayTracking}em`), label: dim(`${t.labelTracking}em`) },
      case: { display: t.displayCase, label: t.labelCase },
      lineHeight: { $type: "number", $value: t.lineHeight },
    },
    fontSize: Object.fromEntries(
      ["2xs", "xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl"].map((k) => [k, dim(s[`--text-${k}`])]),
    ),
    radius: Object.fromEntries(["xs", "sm", "md", "lg", "xl", "2xl"].map((k) => [k, dim(s[`--radius-${k}`])])),
    borderWidth: dim(s["--border-width"]),
    spacing: { unit: { ...dim(s["--spacing"]), $description: "Multiply by N for spacing step N (Tailwind --spacing)" } },
    shadow: {
      style: theme.elevation.style,
      light: elevationVars(theme, "light"),
      dark: elevationVars(theme, "dark"),
    },
    material: {
      alpha: { $type: "number", $value: theme.material.alpha },
      blur: dim(`${theme.material.blur}px`),
      noise: { $type: "number", $value: theme.material.noise },
    },
    motion: {
      duration: {
        fast: { $type: "duration", $value: s["--duration-fast"] },
        base: { $type: "duration", $value: s["--duration-base"] },
        slow: { $type: "duration", $value: s["--duration-slow"] },
      },
      easing: { standard: { $type: "cubicBezier", $value: theme.motion.easing } },
      spring: theme.motion.spring,
    },
    background: theme.background ?? null,
  };
}

/* -------------------------------------------------------------------------- */
/* CSS exports                                                                */
/* -------------------------------------------------------------------------- */

/** Standalone CSS variables (light on :root, dark on .dark / [data-mode=dark]). */
export function themeToCssVariables(theme: ThemeConfig) {
  return `/* Kiln theme: ${theme.name} — ${theme.tagline}\n * Light values on :root, dark values on .dark or [data-mode="dark"].\n */\n${themeToCss(
    theme,
    { selector: ":root", darkSelector: `.dark,\n[data-mode="dark"]` },
  )}`;
}

/** shadcn/ui-compatible variable aliases so existing shadcn components pick up the theme. */
export function themeToShadcnCss(theme: ThemeConfig) {
  const map = (c: ColorSet) => ({
    "--background": c.bg,
    "--foreground": c.fg,
    "--card": c.surface,
    "--card-foreground": c.fg,
    "--popover": c.overlay,
    "--popover-foreground": c.fg,
    "--primary": c.accent,
    "--primary-foreground": c.accentFg,
    "--secondary": c.surface2,
    "--secondary-foreground": c.fg,
    "--muted": c.surface2,
    "--muted-foreground": c.fgMuted,
    "--accent": c.surface2,
    "--accent-foreground": c.fg,
    "--destructive": c.danger,
    "--border": c.border,
    "--input": c.borderStrong,
    "--ring": c.accent,
    "--chart-1": c.accent,
    "--chart-2": c.accent2,
    "--chart-3": c.info,
    "--chart-4": c.success,
    "--chart-5": c.warning,
    "--sidebar": c.surface,
    "--sidebar-foreground": c.fg,
    "--sidebar-primary": c.accent,
    "--sidebar-primary-foreground": c.accentFg,
    "--sidebar-accent": c.surface2,
    "--sidebar-accent-foreground": c.fg,
    "--sidebar-border": c.border,
    "--sidebar-ring": c.accent,
  });
  const fmt = (sel: string, vars: Record<string, string>, extra = "") =>
    `${sel} {\n${extra}${Object.entries(vars)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join("\n")}\n}`;
  const t = theme.typography;
  return `/* Kiln "${theme.name}" for shadcn/ui (Tailwind v4). Paste into globals.css. */\n${fmt(
    ":root",
    map(theme.colors.light),
    `  --radius: ${theme.shape.radius}px;\n  --font-sans: ${fonts[t.sans].stack};\n  --font-serif: ${fonts[t.display].stack};\n  --font-mono: ${fonts[t.mono].stack};\n`,
  )}\n\n${fmt(".dark", map(theme.colors.dark))}\n`;
}

/** A Tailwind v4 entry stylesheet with the theme baked in as defaults. */
export function themeToTailwindCss(theme: ThemeConfig) {
  const light = { ...structureVars(theme), ...pressVars(theme), ...colorVars(theme.colors.light), ...elevationVars(theme, "light") };
  const dark = { ...colorVars(theme.colors.dark), ...elevationVars(theme, "dark") };
  const lines = (v: Record<string, string>) =>
    Object.entries(v)
      .map(([k, val]) => `  ${k}: ${val};`)
      .join("\n");
  return `/* Kiln "${theme.name}" — Tailwind v4 theme.\n * 1. Keep \`@import "tailwindcss";\` and \`@import "./strata.css";\` above this file.\n * 2. Toggle dark mode with class="dark" or data-mode="dark" on <html>.\n */\n:root {\n${lines(
    light,
  )}\n}\n\n.dark,\n[data-mode="dark"] {\n${lines(dark)}\n  color-scheme: dark;\n}\n`;
}

/* -------------------------------------------------------------------------- */
/* DESIGN.md                                                                  */
/* -------------------------------------------------------------------------- */

export interface DesignMdOptions {
  /** File name next to the base stylesheet, e.g. theme.css in a Starter Kit. */
  themeFile?: string;
  /** Base URL for the published catalog, if available. */
  registryOrigin?: string;
  /** Background effect recommended to pair with the theme. */
  background?: { id: string; props?: Record<string, unknown> } | null;
  /** Component names the project prefers. */
  components?: string[];
  /** Motion presets the project prefers. */
  motion?: string[];
  mode?: "light" | "dark";
  lang?: "zh" | "en";
}

export function themeToDesignMd(theme: ThemeConfig, opts: DesignMdOptions = {}) {
  const t = theme.typography;
  const s = structureVars(theme);
  const mode = opts.mode ?? theme.defaultMode;
  const c = theme.colors[mode];
  const other = theme.colors[mode === "light" ? "dark" : "light"];
  const bg = opts.background === undefined ? theme.background : opts.background;
  const themeFile = opts.themeFile ?? `${theme.id}.css`;
  const catalog = opts.registryOrigin ? `${opts.registryOrigin}/r/ai-index.json` : "ai-index.json";
  const isZh = opts.lang === "zh";

  const colorDescZh: Record<keyof ColorSet, string> = {
    bg: "页面最底层背景",
    surface: "卡片、面板、侧边栏表面",
    surface2: "次级面板、凹槽、悬停底色",
    overlay: "弹窗、菜单、气泡、通知浮层",
    fg: "主文字色",
    fgMuted: "次级文字色",
    fgSubtle: "弱化文字、占位符、禁用态",
    border: "默认细边框与分割线",
    borderStrong: "强调边框、输入框轮廓",
    accent: "主强调色（核心按钮、选中、聚焦）",
    accentFg: "强调色背景上的文字/图标色",
    accentInk: "浅/暗底色上的强调色文字",
    accent2: "辅助强调色（图表、装饰高亮）",
    success: "成功状态色",
    warning: "警告状态色",
    danger: "危险/错误状态色",
    info: "信息提示色",
    scrim: "模态弹窗遮罩",
  };

  const descMap = isZh ? colorDescZh : colorDescriptions;
  const colorRows = (Object.keys(colorDescriptions) as (keyof ColorSet)[])
    .filter((k) => c[k])
    .map(
      (k) =>
        `| \`${k === "surface2" ? "surface-2" : k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}\` | \`${c[k]}\` | \`${other[k] ?? "—"}\` | ${descMap[k]} |`,
    )
    .join("\n");

  if (isZh) {
    return `# DESIGN.md — ${theme.name}

> ${theme.tagline}

这份规范由 **Kiln** 导出。编写界面前，请先阅读配色、排版和交互约定。基础控件使用下列语义变量，独立作品保留各自的配色。

## 1. 设计意图与原则

${theme.description}

### 核心原则

${theme.principles.map((p) => `- ${p}`).join("\n")}

## 2. 使用方式

- 主题变量位于 \`${themeFile}\`，基础工具类位于 \`strata.css\`。
- 默认模式：**${mode === "dark" ? "暗色 (dark)" : "浅色 (light)"}**，通过在 \`<html>\` 上切换 \`data-mode="dark"\`（或 \`.dark\`）控制深浅色。
- 使用语义化 Tailwind 工具类：\`bg-bg\`、\`bg-surface\`、\`bg-surface-2\`、\`bg-overlay\`、\`text-fg\`、\`text-fg-muted\`、\`border-border\`、\`bg-accent\`、\`text-accent-fg\`、\`bg-accent-soft\`、\`ring-ring\`。
- 禁止使用原始色板（如 \`bg-blue-500\` 或十六进制色值）。
- 主题描边用 \`edge\` / \`edge-b\`（宽度跟随 \`--border-width\`，当前 ${s["--border-width"]}）；标题用 \`heading\`；小标签用 \`eyebrow\`；毛玻璃表面用 \`material\`；过渡用 \`transition-ui\`；聚焦环用 \`focus-ring\`。

## 3. 配色方案（${mode} / ${mode === "light" ? "dark" : "light"}）

| Token | ${mode} | ${mode === "light" ? "dark" : "light"} | 用途 |
| --- | --- | --- | --- |
${colorRows}

## 4. 字体与排版

| 角色 | 字体 | 说明 |
| --- | --- | --- |
| 界面正文 | ${fonts[t.sans].label} | 字重 ${t.bodyWeight}，行高 ${t.lineHeight}${fonts[t.sans].pkg ? `，包 \`${fonts[t.sans].pkg}\`` : ""} |
| 展示标题 | ${fonts[t.display].label} | 字重 ${t.displayWeight}，字距 ${t.displayTracking}em${fonts[t.display].pkg ? `，包 \`${fonts[t.display].pkg}\`` : ""} |
| 等宽代码 | ${fonts[t.mono].label} | 代码、表格数字、快捷键提示${fonts[t.mono].pkg ? `，包 \`${fonts[t.mono].pkg}\`` : ""} |

字号阶梯（基准 ${t.baseSize}px，比例 ${t.scale}）：
${["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"].map((k) => `\`text-${k}\` ${s[`--text-${k}`]}`).join(" · ")}

## 5. 圆角、间距与表面材质

- 圆角：基准 ${theme.shape.radius}px → \`rounded-sm\` ${s["--radius-sm"]}，\`rounded-md\` ${s["--radius-md"]}，\`rounded-lg\` ${s["--radius-lg"]}，\`rounded-xl\` ${s["--radius-xl"]}。
- 描边宽度：${s["--border-width"]}；基础间距单位：${s["--spacing"]}（密度 ${theme.density}）。
- 阴影风格：**${theme.elevation.style}**；毛玻璃不透明度 ${theme.material.alpha}，模糊 ${theme.material.blur}px。

## 6. 动效规范

- 时长：fast ${s["--duration-fast"]}、base ${s["--duration-base"]}、slow ${s["--duration-slow"]}。
- 弹簧参数：stiffness ${theme.motion.spring.stiffness}，damping ${theme.motion.spring.damping}。
- 必须响应 \`prefers-reduced-motion\`。
${bg ? `\n## 7. 推荐搭配背景\n\n工作台的背景预设为 \`${bg.id}\`。需要独立背景组件时，请在 \`${catalog}\` 中查找已发布的条目。\n` : ""}
## AI Agent 自检清单

1. 基础控件的颜色、圆角、阴影和字体使用语义变量。独立作品保留局部样式和原有配色。
2. 所有交互控件必须有 hover、active、focus-visible（\`focus-ring\`）和 disabled 状态。
3. 正文对比度保持 ≥ 4.5:1，次级文字使用 \`text-fg-muted\`。
4. 优先复用 Kiln 注册表组件，避免重复造轮子。
5. 完整支持键盘导航和减少动态偏好。
`;
  }

  return `# DESIGN.md — ${theme.name}

> ${theme.tagline}

Generated by **Kiln**. Read this guide before writing UI code. Use the theme tokens for shared controls and preserve the individual palettes of standalone pieces.

## 1. Intent

${theme.description}

### Principles

${theme.principles.map((p) => `- ${p}`).join("\n")}

## 2. How to apply

- Theme CSS lives in \`${themeFile}\` (CSS variables). Base utilities live in \`strata.css\`.
- Default mode: **${mode}**. Toggle with \`data-mode="dark"\` (or class \`dark\`) on \`<html>\`.
- Use Tailwind utilities mapped to tokens: \`bg-bg\`, \`bg-surface\`, \`bg-surface-2\`, \`bg-overlay\`,
  \`text-fg\`, \`text-fg-muted\`, \`text-fg-subtle\`, \`border-border\`, \`border-border-strong\`,
  \`bg-accent\`, \`text-accent-fg\`, \`text-accent-ink\`, \`bg-accent-soft\`, \`ring-ring\`.
- Use theme tokens in shared controls. Preserve scoped artwork and original colours in standalone designs.
- Themed strokes: use \`edge\` / \`edge-t\` / \`edge-b\` … (width follows \`--border-width\`, currently ${s["--border-width"]}).
- Headings: \`heading\` utility (display font, weight, tracking, case). Labels: \`eyebrow\`.
- Translucent panels: \`material\` / \`material-overlay\` (alpha ${theme.material.alpha}, blur ${theme.material.blur}px).
- Transitions: \`transition-ui\` (duration ${s["--duration-fast"]}, theme easing). Focus: \`focus-ring\`.

## 3. Color (${mode} / ${mode === "light" ? "dark" : "light"})

| Token | ${mode} | ${mode === "light" ? "dark" : "light"} | Use |
| --- | --- | --- | --- |
${colorRows}

Derived (computed with \`color-mix\`, available as utilities): \`accent-hover\`, \`accent-soft\`,
\`success-soft\`, \`warning-soft\`, \`danger-soft\`, \`info-soft\`, \`hover\`, \`active\`, \`ring\`, \`chart-1…5\`.

## 4. Typography

| Role | Family | Notes |
| --- | --- | --- |
| UI / body | ${fonts[t.sans].label} | weight ${t.bodyWeight}, line-height ${t.lineHeight}${fonts[t.sans].pkg ? `, \`${fonts[t.sans].pkg}\`` : ""} |
| Display | ${fonts[t.display].label} | weight ${t.displayWeight}, tracking ${t.displayTracking}em${t.displayCase !== "none" ? ", uppercase" : ""}${fonts[t.display].pkg ? `, \`${fonts[t.display].pkg}\`` : ""} |
| Mono | ${fonts[t.mono].label} | code, numbers in tables, keyboard hints${fonts[t.mono].pkg ? `, \`${fonts[t.mono].pkg}\`` : ""} |

Scale (base ${t.baseSize}px, ratio ${t.scale}):
${["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"].map((k) => `\`text-${k}\` ${s[`--text-${k}`]}`).join(" · ")}

Labels (\`eyebrow\`): ${t.labelCase === "uppercase" ? "UPPERCASE" : "sentence case"}, tracking ${t.labelTracking}em.

## 5. Shape, space & depth

- Radius: base ${theme.shape.radius}px → \`rounded-xs\` ${s["--radius-xs"]}, \`rounded-sm\` ${s["--radius-sm"]}, \`rounded-md\` ${s["--radius-md"]}, \`rounded-lg\` ${s["--radius-lg"]}, \`rounded-xl\` ${s["--radius-xl"]}, \`rounded-2xl\` ${s["--radius-2xl"]}.
- Border width: ${s["--border-width"]}.
- Spacing unit: ${s["--spacing"]} (density ${theme.density}). Use the Tailwind spacing scale (\`p-4\`, \`gap-3\`); it scales with density.
- Elevation style: **${theme.elevation.style}** → \`shadow-xs\`…\`shadow-xl\`, \`shadow-inset\`. ${
    theme.elevation.style === "none"
      ? "This theme uses no shadows: separate layers with borders and background steps."
      : theme.elevation.style === "hard"
        ? "Shadows are solid offsets; pressed states translate into the shadow."
        : theme.elevation.style === "bevel"
          ? "Shadows are 1px bevels; pressed states use `shadow-inset`."
          : ""
  }
- Material: surface alpha ${theme.material.alpha}, backdrop blur ${theme.material.blur}px, grain ${theme.material.noise}.

## 6. Motion

- Durations: fast ${s["--duration-fast"]}, base ${s["--duration-base"]}, slow ${s["--duration-slow"]}.
- Easing: \`${s["--ease-standard"]}\` (\`ease-standard\`).
- Spring (Motion): stiffness ${theme.motion.spring.stiffness}, damping ${theme.motion.spring.damping}.
- Always honor \`prefers-reduced-motion\`: disable non-essential movement, keep opacity fades short.
${
  bg
    ? `\n## 7. Background\n\nThe Studio background preset is \`${bg.id}\`${
        bg.props && Object.keys(bg.props).length ? ` using \`${JSON.stringify(bg.props)}\`` : ""
      }. Check \`${catalog}\` for separately published backgrounds.\n`
    : ""
}${
  opts.components?.length
    ? `\n## Preferred components\n\n${opts.components.map((n) => `- \`${n}\``).join("\n")}\n`
    : ""
}${opts.motion?.length ? `\n## Preferred motion\n\n${opts.motion.map((n) => `- \`${n}\``).join("\n")}\n` : ""}
## Checklist for agents

1. Use only token-backed utilities for color, radius, shadow and font.
2. Interactive elements need hover, active, focus-visible (\`focus-ring\`) and disabled states.
3. Keep contrast ≥ 4.5:1 for body text; use \`fg-muted\` only for secondary text.
4. Prefer Kiln registry components before writing new ones.
5. Respect reduced motion and keyboard navigation.
`;
}
