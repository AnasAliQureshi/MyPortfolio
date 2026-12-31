import { MeshStandardMaterial } from "three";

/** Shared across every mesh in the model, so the GPU compiles only a handful of programs. */
export const plaster = new MeshStandardMaterial({ color: "#dcdad3", roughness: 0.92 });
export const plasterDim = new MeshStandardMaterial({ color: "#a9aaa5", roughness: 0.95 });
export const graphite = new MeshStandardMaterial({ color: "#2b3032", roughness: 0.85 });
export const slabMid = new MeshStandardMaterial({ color: "#3a4144", roughness: 0.85 });
export const opening = new MeshStandardMaterial({ color: "#1a1e1f", roughness: 0.6 });
export const cloth = new MeshStandardMaterial({ color: "#b52a1e", roughness: 0.75 });
export const thread = new MeshStandardMaterial({
  color: "#d8321f",
  emissive: "#d8321f",
  emissiveIntensity: 0.55,
  roughness: 0.5,
});
export const pulse = new MeshStandardMaterial({
  color: "#ffe9e2",
  emissive: "#ff8a70",
  emissiveIntensity: 1.6,
});
