import { ArrowRight, Plus, Settings, Sparkles, Wand2, Zap } from "lucide-react";
import { Button } from "@/registry/strata/ui/button";

type Variant =
  | "primary"
  | "secondary"
  | "soft"
  | "outline"
  | "ghost"
  | "danger"
  | "link"
  | "shimmer"
  | "glow"
  | "beam"
  | "glass";

export default function ButtonDemo({
  variant = "shimmer",
  size = "md",
  label = "Continue",
  loading = false,
  disabled = false,
}: {
  variant?: Variant;
  size?: "xs" | "sm" | "md" | "lg";
  label?: string;
  loading?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-7">
      <Button variant={variant} size={size} loading={loading} disabled={disabled}>
        {label}
        {variant !== "link" && <ArrowRight />}
      </Button>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button size="sm" variant="shimmer">
          <Sparkles /> Shimmer
        </Button>
        <Button size="sm" variant="glow">
          <Zap /> Glow
        </Button>
        <Button size="sm" variant="beam">
          <Wand2 /> Beam
        </Button>
        <Button size="sm" variant="glass">
          Glass
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="sm">
          <Plus /> New issue
        </Button>
        <Button size="sm" variant="secondary">
          Secondary
        </Button>
        <Button size="sm" variant="soft">
          Soft
        </Button>
        <Button size="sm" variant="outline">
          Outline
        </Button>
        <Button size="sm" variant="ghost">
          Ghost
        </Button>
        <Button size="icon-sm" variant="secondary" aria-label="Settings">
          <Settings />
        </Button>
      </div>
    </div>
  );
}
