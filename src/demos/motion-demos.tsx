import * as React from "react";
import { Home, Layers, Palette, Search, Settings, Disc3, Terminal } from "lucide-react";
import { Button } from "@/registry/strata/ui/button";
import { TiltCard } from "@/registry/strata/motion/tilt-card";
import { SpotlightCard } from "@/registry/strata/motion/spotlight-card";
import { SpringPress } from "@/registry/strata/motion/spring-press";
import { LayoutTabs } from "@/registry/strata/motion/layout-tabs";
import { NumberTicker } from "@/registry/strata/motion/number-ticker";
import { TextReveal } from "@/registry/strata/motion/text-reveal";
import { TextScramble } from "@/registry/strata/motion/text-scramble";
import { Marquee } from "@/registry/strata/motion/marquee";
import { DraggableList, type DraggableItem } from "@/registry/strata/motion/draggable-list";
import { Dock } from "@/registry/strata/motion/dock";

type DemoComp = React.ComponentType<Record<string, unknown>>;

export const motionDemos: Record<string, DemoComp> = {
  "tilt-card": ({ maxTilt = 10, glare = true }) => (
    <TiltCard maxTilt={Number(maxTilt)} glare={Boolean(glare)} className="w-72 p-6">
      <span className="eyebrow">Admit one</span>
      <h3 className="heading mt-1 text-2xl">Studio visit</h3>
      <p className="mt-2 text-xs text-fg-muted">
        Friday · 18:30 — 21:00
      </p>
    </TiltCard>
  ),

  "spotlight-card": ({ radius = 260, intensity = 0.2 }) => (
    <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
      {[
        ["Side A", "Night train · 12′ 38″"],
        ["Side B", "Past midnight · 08′ 20″"],
      ].map(([title, desc]) => (
        <SpotlightCard key={title} radius={Number(radius)} intensity={Number(intensity)}>
          <h3 className="heading text-lg">{title}</h3>
          <p className="mt-1.5 text-xs text-fg-muted">{desc}</p>
        </SpotlightCard>
      ))}
    </div>
  ),

  "spring-press": ({ hoverScale = 1.03, tapScale = 0.96 }) => (
    <div className="flex flex-wrap gap-3">
      {["Deploy", "Preview", "Export"].map((label) => (
        <SpringPress key={label} hoverScale={Number(hoverScale)} tapScale={Number(tapScale)}>
          <Button variant={label === "Deploy" ? "primary" : "secondary"}>{label}</Button>
        </SpringPress>
      ))}
    </div>
  ),

  "layout-tabs": ({ stiffness = 420, damping = 34 }) => {
    const [val, setVal] = React.useState("overview");
    return (
      <LayoutTabs
        value={val}
        onChange={setVal}
        stiffness={Number(stiffness)}
        damping={Number(damping)}
        items={[
          { id: "overview", label: "Overview" },
          { id: "tokens", label: "Tokens" },
          { id: "motion", label: "Motion" },
          { id: "export", label: "Export" },
        ]}
      />
    );
  },

  "number-ticker": ({ value = 14820, decimals = 0 }) => (
    <div className="text-center">
      <span className="eyebrow">Steps today</span>
      <div className="heading mt-1 text-5xl">
        <NumberTicker value={Number(value)} decimals={Number(decimals)} />
      </div>
    </div>
  ),

  "text-reveal": ({ stagger = 0.045, duration = 0.45 }) => (
    <div className="max-w-lg text-center">
      <TextReveal
        text="A walk in the mountains"
        stagger={Number(stagger)}
        duration={Number(duration)}
        className="heading text-3xl"
      />
    </div>
  ),

  "text-scramble": ({ text = "AMSTERDAM", speed = 28 }) => (
    <div className="text-center space-y-2">
      <TextScramble text={String(text)} speed={Number(speed)} className="text-2xl font-semibold text-accent-ink" />
      <p className="text-xs text-fg-subtle">Hover over the label to decode again.</p>
    </div>
  ),

  marquee: ({ speed = 22, reverse = false, pauseOnHover = true }) => (
    <div className="w-full max-w-2xl">
      <Marquee speed={Number(speed)} reverse={Boolean(reverse)} pauseOnHover={Boolean(pauseOnHover)}>
        {["Paper", "Graphite", "Aurora Glass", "Swiss", "Brutal", "Terminal", "Noir", "Moss", "Clay", "Platinum"].map(
          (name) => (
            <span
              key={name}
              className="edge border-border rounded-full bg-surface px-4 py-1.5 text-xs font-medium text-fg shadow-xs"
            >
              {name}
            </span>
          ),
        )}
      </Marquee>
    </div>
  ),

  "draggable-list": () => {
    const [items, setItems] = React.useState<DraggableItem[]>([
      { id: "1", label: "Color palette (OKLCH)", meta: "tokens.color" },
      { id: "2", label: "Typography & modular scale", meta: "tokens.font" },
      { id: "3", label: "Elevation & material blur", meta: "tokens.shadow" },
      { id: "4", label: "Spring motion curves", meta: "tokens.motion" },
    ]);
    return <DraggableList items={items} onReorder={setItems} className="w-full max-w-sm" />;
  },

  dock: ({ magnification = 58, distance = 120 }) => (
    <Dock
      magnification={Number(magnification)}
      distance={Number(distance)}
      items={[
        { id: "home", label: "Home", icon: <Home /> },
        { id: "themes", label: "Themes", icon: <Palette /> },
        { id: "layers", label: "Backgrounds", icon: <Layers /> },
        { id: "motion", label: "Motion", icon: <Disc3 /> },
        { id: "search", label: "Search", icon: <Search /> },
        { id: "cli", label: "CLI", icon: <Terminal /> },
        { id: "settings", label: "Settings", icon: <Settings /> },
      ]}
    />
  ),
};
