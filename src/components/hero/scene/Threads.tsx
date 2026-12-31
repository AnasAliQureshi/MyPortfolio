"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { CurvePath, LineCurve3, QuadraticBezierCurve3, TubeGeometry, Vector3, type Mesh } from "three";
import type { ModuleId } from "@/data/modules";
import { pulse, thread } from "./materials";

const Y = 0.05;
const RADIUS = 0.5;

/** Right-angled route with rounded corners, running along the floor. */
function route(points: [number, number][]) {
  const path = new CurvePath<Vector3>();
  const v = points.map(([x, z]) => new Vector3(x, Y, z));
  let from = v[0]!;
  for (let i = 1; i < v.length - 1; i++) {
    const corner = v[i]!;
    const into = corner.clone().add(v[i - 1]!.clone().sub(corner).setLength(RADIUS));
    const out = corner.clone().add(v[i + 1]!.clone().sub(corner).setLength(RADIUS));
    path.add(new LineCurve3(from, into));
    path.add(new QuadraticBezierCurve3(into, corner, out));
    from = out;
  }
  path.add(new LineCurve3(from, v[v.length - 1]!));
  return path;
}

type Spoke = Exclude<ModuleId, "ledger">;

const routes: Record<Spoke, [number, number][]> = {
  warehouse: [[-4.3, -1.3], [-4.3, -0.5], [-1, -0.5]],
  gate: [[-3.4, 1.6], [-3.4, 0.35], [-1, 0.35]],
  counter: [[0.2, 3], [0.2, 0.6]],
  ward: [[4.8, -1.8], [4.8, -0.5], [1, -0.5]],
  reports: [[4.6, 2.1], [4.6, 0.35], [1, 0.35]],
};

export function Threads({ active, animate }: { active: ModuleId; animate: boolean }) {
  return (Object.keys(routes) as Spoke[]).map((id, i) => (
    <Thread key={id} points={routes[id]} offset={i / 5} hot={active === id || active === "ledger"} animate={animate} />
  ));
}

interface ThreadProps {
  points: [number, number][];
  offset: number;
  hot: boolean;
  animate: boolean;
}

function Thread({ points, offset, hot, animate }: ThreadProps) {
  const { path, tube } = useMemo(() => {
    const p = route(points);
    return { path: p, tube: new TubeGeometry(p, 72, 0.045, 6) };
  }, [points]);
  const bead = useRef<Mesh>(null);
  const travelled = useRef(offset);

  useFrame((_, delta) => {
    if (!animate || !bead.current) return;
    travelled.current = (travelled.current + delta * (hot ? 0.42 : 0.2)) % 1;
    path.getPointAt(travelled.current, bead.current.position);
    bead.current.scale.setScalar(hot ? 1.5 : 1);
  });

  return (
    <>
      <mesh geometry={tube} material={thread} />
      <mesh ref={bead} material={pulse} position={path.getPointAt(offset)}>
        <sphereGeometry args={[0.085, 10, 10]} />
      </mesh>
    </>
  );
}

