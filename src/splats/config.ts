import { SplatFileType } from "@sparkjsdev/spark";

export interface SplatConfig {
  id: string;
  url: string;
  fileType?: SplatFileType;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

/**
 * Splat Registry
 *
 * Add new splats here! Each splat needs:
 * - id: Unique identifier
 * - url: Path to splat file (in /public folder)
 * - fileType: (Optional) Explicit file type (e.g., SplatFileType.PCSOGS for .sog)
 * - position: [x, y, z] coordinates
 * - rotation: [x, y, z] rotation in radians
 * - scale: [x, y, z] scale factors
 */
export const SPLATS: SplatConfig[] = [
  {
    id: "794",
    url: `${import.meta.env.BASE_URL}794.spz`,
    fileType: SplatFileType.SPZ, // Try without fileType - Spark may auto-detect
    position: [0, 0.75, 0],
    rotation: [Math.PI, 0, 0],
    scale: [1, 1, 1],
  },
];
