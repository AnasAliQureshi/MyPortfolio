"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Matrix4, Quaternion, Vector3, type InstancedMesh } from "three";
import { Box } from "./Box";
import { cloth, graphite, plaster, plasterDim, slabMid } from "./materials";

export const SLAB: [number, number, number] = [15, 0.3, 10.5];

interface Item {
  at: [number, number, number];
  scale: [number, number, number];
}

function useInstances(items: Item[]) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = new Matrix4();
    const q = new Quaternion();
    items.forEach(({ at, scale }, i) => {
      ref.current?.setMatrixAt(i, m.compose(new Vector3(...at), q, new Vector3(...scale)));
    });
    if (ref.current) {
      ref.current.instanceMatrix.needsUpdate = true;
      ref.current.computeBoundingSphere();
    }
  }, [items]);
  return ref;
}

/** Business rules: a dense board of interlocking blocks. */
export function RulesLayer() {
  const { light, red } = useMemo(() => {
    const light: Item[] = [];
    const red: Item[] = [];
    for (let x = 0; x < 11; x++) {
      for (let z = 0; z < 7; z++) {
        // Deterministic variation, so server, client and poster all agree.
        const n = (x * 7 + z * 13 + x * z * 3) % 10;
        if (n === 4) continue;
        const h = 0.12 + (n % 5) * 0.09;
        const item: Item = {
          at: [-6.3 + x * 1.26, 0.15 + h / 2, -4.1 + z * 1.36],
          scale: [n % 3 === 0 ? 1.08 : 0.8, h, n % 2 ? 0.95 : 0.62],
        };
        (n === 7 ? red : light).push(item);
      }
    }
    return { light, red };
  }, []);
  const lightRef = useInstances(light);
  const redRef = useInstances(red);
  return (
    <>
      <Box size={SLAB} at={[0, -0.15, 0]} material={slabMid} />
      <instancedMesh ref={lightRef} args={[undefined, undefined, light.length]} material={plasterDim} castShadow receiveShadow>
        <boxGeometry />
      </instancedMesh>
      <instancedMesh ref={redRef} args={[undefined, undefined, red.length]} material={cloth} castShadow receiveShadow>
        <boxGeometry />
      </instancedMesh>
    </>
  );
}

/** Data: rows of storage drums. */
export function DataLayer() {
  const discs = useMemo(() => {
    const items: Item[] = [];
    for (let x = 0; x < 6; x++)
      for (let z = 0; z < 4; z++)
        for (let y = 0; y < 3; y++)
          items.push({ at: [-5.75 + x * 2.3, 0.3 + y * 0.3, -3.75 + z * 2.5], scale: [0.78, 0.23, 0.78] });
    return items;
  }, []);
  const bands = useMemo(
    () => discs.filter((_, i) => i % 7 === 2).map(({ at }) => ({ at, scale: [0.8, 0.12, 0.8] }) satisfies Item),
    [discs],
  );
  const discRef = useInstances(discs);
  const bandRef = useInstances(bands);
  return (
    <>
      <Box size={SLAB} at={[0, -0.15, 0]} material={graphite} />
      <instancedMesh ref={discRef} args={[undefined, undefined, discs.length]} material={plaster} castShadow receiveShadow>
        <cylinderGeometry args={[1, 1, 1, 28]} />
      </instancedMesh>
      <instancedMesh ref={bandRef} args={[undefined, undefined, bands.length]} material={cloth}>
        <cylinderGeometry args={[1, 1, 1, 28]} />
      </instancedMesh>
    </>
  );
}
