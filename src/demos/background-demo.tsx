import * as React from "react";
import { BackgroundLayer } from "@/registry/strata/backgrounds";

export function createBackgroundDemo(id: string): React.ComponentType<Record<string, unknown>> {
  return function BackgroundStageDemo(props: Record<string, unknown>) {
    return (
      <div className="relative h-full min-h-[inherit] w-full overflow-hidden">
        <BackgroundLayer id={id} props={props} />
      </div>
    );
  };
}
