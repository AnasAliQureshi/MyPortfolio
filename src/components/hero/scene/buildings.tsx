"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { ExtrudeGeometry, Shape, type Group } from "three";
import type { ModuleId } from "@/data/modules";
import { Box } from "./Box";
import { cloth, graphite, opening, plaster, plasterDim } from "./materials";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** A stack of cloth-bound account books: the centre of the business. */
function Ledger() {
  const books = [
    { w: 2.5, d: 1.8, turn: 0 },
    { w: 2.5, d: 1.8, turn: 0.07 },
    { w: 2.3, d: 1.7, turn: -0.09 },
    { w: 2.3, d: 1.7, turn: 0.03 },
    { w: 2.1, d: 1.55, turn: 0.2 },
  ];
  return books.map(({ w, d, turn }, i) => (
    <group key={i} position={[0, i * 0.42, 0]} rotation={[0, turn, 0]}>
      <Box size={[w, 0.05, d]} material={cloth} />
      <Box size={[w - 0.1, 0.28, d - 0.12]} at={[0.03, 0.05, 0]} material={plaster} />
      <Box size={[w, 0.05, d]} at={[0, 0.33, 0]} material={cloth} />
      <Box size={[0.06, 0.38, d]} at={[-w / 2 + 0.03, 0, 0]} material={cloth} />
    </group>
  ));
}

/** Saw-tooth roof, like the mills these systems were installed in. */
function Warehouse() {
  const tooth = useMemo(() => {
    const s = new Shape();
    s.moveTo(0, 0);
    s.lineTo(1, 0);
    s.lineTo(0, 0.62);
    s.closePath();
    return new ExtrudeGeometry(s, { depth: 2.6, bevelEnabled: false });
  }, []);
  return (
    <>
      <Box size={[4, 1.25, 2.6]} material={plaster} />
      {range(4).map((i) => (
        <mesh key={i} geometry={tooth} position={[-2 + i, 1.25, -1.3]} material={plaster} castShadow receiveShadow />
      ))}
      {range(3).map((i) => (
        <Box key={i} size={[0.8, 0.8, 0.04]} at={[-1.25 + i * 1.25, 0, 1.3]} material={opening} />
      ))}
      <Box size={[0.42, 0.34, 0.42]} at={[-1.5, 0, 1.85]} material={plasterDim} />
      <Box size={[0.42, 0.34, 0.42]} at={[-1.02, 0, 1.9]} material={plasterDim} />
      <Box size={[0.42, 0.34, 0.42]} at={[-1.28, 0.34, 1.87]} material={cloth} />
    </>
  );
}

/** Truck scale with a cabin. The truck rolls on, is weighed, and leaves. */
function Weighbridge({ animate }: { animate: boolean }) {
  const truck = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!animate || !truck.current) return;
    const t = (clock.elapsedTime % 9) / 9;
    const ease = (x: number) => x * x * (3 - 2 * x);
    const x = t < 0.3 ? -1.35 + 1.35 * ease(t / 0.3) : t < 0.65 ? 0 : -1.35 * ease((t - 0.65) / 0.35);
    truck.current.position.x = x;
  });
  return (
    <>
      <Box size={[3.4, 0.1, 1.25]} at={[0, 0, 0.1]} material={graphite} />
      <Box size={[2.7, 0.04, 0.95]} at={[0, 0.1, 0.1]} material={plasterDim} />
      <Box size={[0.95, 0.85, 0.7]} at={[1, 0, -0.95]} material={plaster} />
      <Box size={[1.1, 0.07, 0.85]} at={[1, 0.85, -0.95]} material={cloth} />
      <Box size={[0.6, 0.3, 0.03]} at={[1, 0.38, -0.6]} material={opening} />
      <group ref={truck} position={[0, 0.14, 0.1]}>
        <Box size={[1.25, 0.55, 0.62]} at={[-0.18, 0.14, 0]} material={plaster} />
        <Box size={[0.4, 0.44, 0.58]} at={[0.7, 0.1, 0]} material={cloth} />
        <Box size={[0.03, 0.18, 0.46]} at={[0.91, 0.3, 0]} material={opening} />
        {[-0.6, -0.2, 0.68].map((x) => (
          <mesh key={x} position={[x, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]} material={opening}>
            <cylinderGeometry args={[0.1, 0.1, 0.66, 12]} />
          </mesh>
        ))}
      </group>
    </>
  );
}

/** Shopfront with a striped awning. */
function Counter() {
  return (
    <>
      <Box size={[2.4, 1.15, 1.2]} material={plaster} />
      <Box size={[2.5, 0.12, 1.3]} at={[0, 1.15, 0]} material={plasterDim} />
      <Box size={[1.35, 0.62, 0.04]} at={[-0.35, 0.18, 0.6]} material={opening} />
      <Box size={[0.42, 0.8, 0.04]} at={[0.82, 0, 0.6]} material={opening} />
      <group position={[0, 0.86, 0.82]} rotation={[0.42, 0, 0]}>
        {range(8).map((i) => (
          <Box
            key={i}
            size={[0.3, 0.04, 0.52]}
            at={[-1.05 + i * 0.3, 0, 0]}
            material={i % 2 ? plaster : cloth}
          />
        ))}
      </group>
    </>
  );
}

/** Hospital: two wings with rows of windows. */
function Ward() {
  return (
    <>
      <Box size={[3.3, 1.9, 1.3]} at={[0, 0, -0.55]} material={plaster} />
      <Box size={[1.3, 1.25, 1.5]} at={[-1, 0, 0.8]} material={plaster} />
      <Box size={[3.4, 0.07, 1.4]} at={[0, 1.9, -0.55]} material={plasterDim} />
      <Box size={[0.8, 0.28, 0.6]} at={[0.7, 1.97, -0.6]} material={plasterDim} />
      {range(3).flatMap((row) =>
        range(4).map((col) => (
          <Box
            key={`${row}-${col}`}
            size={[0.26, 0.3, 0.03]}
            at={[-0.08 + col * 0.45, 0.25 + row * 0.56, 0.1]}
            material={opening}
          />
        )),
      )}
      {range(2).flatMap((row) =>
        range(2).map((col) => (
          <Box
            key={`w${row}-${col}`}
            size={[0.26, 0.3, 0.03]}
            at={[-1.28 + col * 0.52, 0.22 + row * 0.52, 1.55]}
            material={opening}
          />
        )),
      )}
      <Box size={[0.75, 0.07, 0.5]} at={[0.3, 0.62, 0.32]} material={cloth} />
    </>
  );
}

/** A bar chart you could walk around. */
function Reports() {
  const heights = [0.7, 1.15, 0.95, 1.7, 2.35];
  return heights.map((h, i) => (
    <Box
      key={i}
      size={[0.52, h, 1.15]}
      at={[-1.3 + i * 0.65, 0, 0]}
      material={i === heights.length - 1 ? cloth : plaster}
    />
  ));
}

export const placement: Record<ModuleId, [number, number, number]> = {
  ledger: [0, 0, -0.1],
  warehouse: [-4.3, 0, -2.8],
  gate: [-4.4, 0, 2.7],
  counter: [0.2, 0, 3.6],
  ward: [4.5, 0, -2.6],
  reports: [4.6, 0, 2.6],
};

interface BuildingsProps {
  active: ModuleId;
  animate: boolean;
  onSelect: (id: ModuleId) => void;
}

export function Buildings({ active, animate, onSelect }: BuildingsProps) {
  const content: Record<ModuleId, React.ReactNode> = {
    ledger: <Ledger />,
    warehouse: <Warehouse />,
    gate: <Weighbridge animate={animate} />,
    counter: <Counter />,
    ward: <Ward />,
    reports: <Reports />,
  };
  return (Object.keys(placement) as ModuleId[]).map((id) => (
    <Building key={id} id={id} raised={active === id} onSelect={onSelect}>
      {content[id]}
    </Building>
  ));
}

interface BuildingProps {
  id: ModuleId;
  raised: boolean;
  onSelect: (id: ModuleId) => void;
  children: React.ReactNode;
}

function Building({ id, raised, onSelect, children }: BuildingProps) {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    const target = raised ? 0.38 : 0;
    group.current.position.y += (target - group.current.position.y) * Math.min(1, delta * 7);
  });
  return (
    <group
      ref={group}
      position={placement[id]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onSelect(id);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(id);
      }}
    >
      {children}
    </group>
  );
}
