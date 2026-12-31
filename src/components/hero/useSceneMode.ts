"use client";

import { useCallback, useEffect, useState } from "react";

interface DeviceHints extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

export type SceneMode = "poster" | "live" | "live-light";

/** True when WebGL would run on the CPU, which makes the whole page stutter. */
function rendersInSoftware(gl: WebGL2RenderingContext) {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
}

function detect(): SceneMode {
  const nav = navigator as DeviceHints;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "poster";
  if (nav.connection?.saveData) return "poster";
  if ((nav.deviceMemory ?? 8) < 4 || (navigator.hardwareConcurrency ?? 8) < 4) return "poster";
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return "poster";
  const software = rendersInSoftware(gl);
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  if (software) return "poster";
  return matchMedia("(pointer: coarse), (max-width: 1023px)").matches ? "live-light" : "live";
}

/** Starts as the still image and upgrades to WebGL once the page is idle and the device is up to it. */
export function useSceneMode() {
  const [mode, setMode] = useState<SceneMode>("poster");
  useEffect(() => {
    const run = () => setMode(detect());
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(run, { timeout: 2500 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(run, 600);
    return () => clearTimeout(id);
  }, []);
  /** For when the device turns out to be slower than it looked. */
  const giveUp = useCallback(() => setMode("poster"), []);
  return { mode, giveUp };
}
