import * as React from "react";
import { Aurora } from "./aurora";
import { MeshGradient } from "./mesh-gradient";
import { SoftBlobs } from "./soft-blobs";
import { RadialGlow } from "./radial-glow";
import { PaperGrain } from "./paper-grain";
import { Dither } from "./dither";
import { DotGrid } from "./dot-grid";
import { LineGrid } from "./line-grid";
import { SwissGrid } from "./swiss-grid";
import { Scanlines } from "./scanlines";
import { Topography } from "./topography";
import { Spotlight } from "./spotlight";
import { CursorGrid } from "./cursor-grid";
import { Starfield } from "./starfield";
import { Particles } from "./particles";
import { FluidWaves } from "./fluid-waves";
import { MatrixRain } from "./matrix-rain";

export {
  Aurora,
  MeshGradient,
  SoftBlobs,
  RadialGlow,
  PaperGrain,
  Dither,
  DotGrid,
  LineGrid,
  SwissGrid,
  Scanlines,
  Topography,
  Spotlight,
  CursorGrid,
  Starfield,
  Particles,
  FluidWaves,
  MatrixRain,
};

export const backgroundComponents: Record<string, React.ComponentType<Record<string, unknown>>> = {
  aurora: Aurora as React.ComponentType<Record<string, unknown>>,
  "mesh-gradient": MeshGradient as React.ComponentType<Record<string, unknown>>,
  "soft-blobs": SoftBlobs as React.ComponentType<Record<string, unknown>>,
  "radial-glow": RadialGlow as React.ComponentType<Record<string, unknown>>,
  "paper-grain": PaperGrain as React.ComponentType<Record<string, unknown>>,
  dither: Dither as React.ComponentType<Record<string, unknown>>,
  "dot-grid": DotGrid as React.ComponentType<Record<string, unknown>>,
  "line-grid": LineGrid as React.ComponentType<Record<string, unknown>>,
  "swiss-grid": SwissGrid as React.ComponentType<Record<string, unknown>>,
  scanlines: Scanlines as React.ComponentType<Record<string, unknown>>,
  topography: Topography as React.ComponentType<Record<string, unknown>>,
  spotlight: Spotlight as React.ComponentType<Record<string, unknown>>,
  "cursor-grid": CursorGrid as React.ComponentType<Record<string, unknown>>,
  starfield: Starfield as React.ComponentType<Record<string, unknown>>,
  particles: Particles as React.ComponentType<Record<string, unknown>>,
  "fluid-waves": FluidWaves as React.ComponentType<Record<string, unknown>>,
  "matrix-rain": MatrixRain as React.ComponentType<Record<string, unknown>>,
};

// Built-in themes can still name older token layers. The studio picker only
// lists published designs and loads those standalone backgrounds on demand.
const patterns = import.meta.glob("./collection/*.tsx") as Record<string,()=>Promise<{default:React.ComponentType<Record<string,unknown>>}>>;
const newLayers = new Map(Object.entries(patterns).map(([file,load])=>[file,React.lazy(load)]));

export function BackgroundLayer({
  id,
  props,
  className,
}: {
  id?: string | null;
  props?: Record<string, unknown>;
  className?: string;
}) {
  if (!id || id === "none") return null;
  const Pattern = newLayers.get("./collection/"+id+".tsx");
  if (Pattern) return <div className={className} style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"}}>
    <React.Suspense fallback={null}><Pattern {...props}/></React.Suspense>
  </div>;
  const Comp = backgroundComponents[id];
  if (!Comp) return null;
  return <Comp {...props} className={className} />;
}
