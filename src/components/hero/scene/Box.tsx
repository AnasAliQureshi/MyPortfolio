import type { Material } from "three";

type Vec3 = [number, number, number];

interface BoxProps {
  size: Vec3;
  /** Position of the centre of the base, so everything stands on the floor by default. */
  at?: Vec3;
  material: Material;
  rotation?: Vec3;
}

export function Box({ size, at = [0, 0, 0], material, rotation }: BoxProps) {
  return (
    <mesh
      position={[at[0], at[1] + size[1] / 2, at[2]]}
      rotation={rotation}
      material={material}
      castShadow
      receiveShadow
    >
      <boxGeometry args={size} />
    </mesh>
  );
}
