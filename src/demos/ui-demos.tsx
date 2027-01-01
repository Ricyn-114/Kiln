import * as React from "react";
import { Switch } from "@/registry/strata/ui/switch";
import { Slider } from "@/registry/strata/ui/slider";
import { Progress, ProgressRing } from "@/registry/strata/ui/progress";

type DemoComp = React.ComponentType<Record<string, unknown>>;

export const uiDemos: Record<string, DemoComp> = {
  switch: ({ size = "md", disabled }) => (
    <Switch aria-label="Auto save" defaultChecked disabled={!!disabled} size={size==="sm"?"sm":"md"}/>
  ),
  slider: ({ step = 1, disabled }) => (
    <Slider aria-label="Volume" disabled={!!disabled} className="w-64" step={Number(step)} defaultValue={[40]} max={100}/>
  ),
  progress: ({ value = 68, tone = "accent", indeterminate = false }) => (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      <div className="w-full space-y-2">
        <div className="flex justify-between text-xs text-fg-muted">
          <span>Building registry…</span>
          <span className="font-mono">{Number(value)}%</span>
        </div>
        <Progress value={Number(value)} tone={tone as "accent"} indeterminate={Boolean(indeterminate)} />
      </div>
      <ProgressRing value={Number(value)} />
    </div>
  ),

};
