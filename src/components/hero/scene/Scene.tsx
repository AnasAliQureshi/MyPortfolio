"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { MathUtils, type Group, type Mesh } from "three";
import type { ModuleId } from "@/data/modules";
import { Box } from "./Box";
import { Buildings, placement } from "./buildings";
import { DataLayer, RulesLayer, SLAB } from "./LowerLayers";
import { graphite, thread } from "./materials";
import { Threads } from "./Threads";

const { damp, clamp, lerp, smoothstep } = MathUtils;

const anchors = Object.values(placement);
/** Vertical distance between layers once the model is fully apart. */
const GAP = 5.4;
const REST = 0.42;

interface ModelProps {
  active: ModuleId;
  separation: MotionValue<number>;
  onSelect: (id: ModuleId) => void;
}

function Model({ active, separation, onSelect }: ModelProps) {
  const root = useRef<Group>(null);
  const top = useRef<Group>(null);
  const middle = useRef<Group>(null);
  const bottom = useRef<Group>(null);
  const columns = useRef<(Mesh | null)[]>([]);
  const spread = useRef(0);
  const viewport = useThree((s) => s.viewport);

  useFrame(({ pointer }, delta) => {
    if (!root.current || !top.current || !middle.current || !bottom.current) return;
    const dt = Math.min(delta, 0.05);
    spread.current = damp(spread.current, smoothstep(separation.get(), 0.08, 0.72), 9, dt);
    const s = spread.current;
    const gap = lerp(REST, GAP, s);

    top.current.position.y = gap;
    bottom.current.position.y = -gap;
    // The hidden layers are skipped entirely until they start to show.
    middle.current.scale.y = bottom.current.scale.y = clamp(s * 3 + 0.02, 0.02, 1);

    const fit = Math.min(viewport.width / 18.8, viewport.height / 12.3);
    const apart = Math.min(viewport.width / 19, viewport.height / 21);
    root.current.scale.setScalar(lerp(fit, apart, s));
    // The closed model sits low in its frame, so lift it to the optical centre.
    root.current.position.y = lerp(viewport.height * 0.055, 0, s);
    root.current.rotation.y = damp(root.current.rotation.y, -0.62 + pointer.x * 0.1 + s * 0.14, 3, dt);
    root.current.rotation.x = damp(root.current.rotation.x, -pointer.y * 0.035, 3, dt);

    for (const column of columns.current) {
      if (!column) continue;
      column.scale.y = gap * 2;
      column.visible = s > 0.02;
    }
  });

  return (
    <group ref={root} rotation={[0, -0.62, 0]}>
      <group ref={top} position={[0, REST, 0]}>
        <Box size={SLAB} at={[0, -0.3, 0]} material={graphite} />
        <Buildings active={active} animate onSelect={onSelect} />
        <Threads active={active} animate />
      </group>
      <group ref={middle}>
        <RulesLayer />
      </group>
      <group ref={bottom} position={[0, -REST, 0]}>
        <DataLayer />
      </group>
      {anchors.map(([x, , z], i) => (
        <mesh
          key={i}
          ref={(m) => {
            columns.current[i] = m;
          }}
          position={[x, -0.2, z]}
          material={thread}
          visible={false}
        >
          <cylinderGeometry args={[0.05, 0.05, 1, 6]} />
        </mesh>
      ))}
    </group>
  );
}

/** Reports once a few frames have really been drawn, so the still image never hides too early. */
function FirstFrames({ onDrawn }: { onDrawn: () => void }) {
  const drawn = useRef(0);
  useFrame(() => {
    drawn.current += 1;
    if (drawn.current === 4) onDrawn();
  });
  return null;
}

interface SceneProps extends ModelProps {
  running: boolean;
  shadows: boolean;
  onReady: () => void;
  onTooSlow: () => void;
}

export default function Scene({ running, shadows, onReady, onTooSlow, ...model }: SceneProps) {
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      shadows={shadows ? "percentage" : false}
      dpr={dpr}
      frameloop={running ? "always" : "never"}
      camera={{ position: [0, 21, 32], fov: 20, near: 5, far: 90 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
      aria-hidden
      tabIndex={-1}
    >
      <PerformanceMonitor
        flipflops={3}
        onIncline={() => setDpr(2)}
        onDecline={() => (dpr > 1 ? setDpr(1) : onTooSlow())}
      />
      <hemisphereLight args={["#e9eef0", "#23282a", 0.85]} />
      <directionalLight
        position={[-9, 16, 9]}
        intensity={3.1}
        color="#fff4e8"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-camera-near={2}
        shadow-camera-far={45}
        shadow-bias={-0.0006}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[12, 5, -9]} intensity={0.8} color="#9fb6c4" />
      <Model {...model} />
      <FirstFrames onDrawn={onReady} />
    </Canvas>
  );
}
