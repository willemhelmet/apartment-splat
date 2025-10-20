export interface SplatConfig {
  id: string;
  url: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

/**
 * Splat Registry
 *
 * Add new splats here! Each splat needs:
 * - id: Unique identifier
 * - url: Path to .spz file (in /public folder)
 * - position: [x, y, z] coordinates
 * - rotation: [x, y, z] rotation in radians
 * - scale: [x, y, z] scale factors
 */
export const SPLATS: SplatConfig[] = [
  {
    id: "hallway_workout_room",
    url: "/hallway_workout_room.spz",
    position: [0, 0.75, 0],
    rotation: [Math.PI, 0, 0],
    scale: [1.3, 1.3, 1.3],
  },
  // {
  //   id: "workout-room",
  //   url: "/workout_room_no_sh.spz",
  //   position: [0, 0.75, 0],
  //   rotation: [Math.PI, 0, 0],
  //   scale: [1.3, 1.3, 1.3],
  // },
  // {
  //   id: "hallway",
  //   url: "/hallway.spz",
  //   position: [-3.0, 0.75, 0], // Connected to workout room (adjust as needed)
  //   rotation: [Math.PI, 0, 0],
  //   scale: [1, 1, 1],
  // },
  // Add 5 more splats here following the same pattern!
  // {
  //   id: "your-splat-name",
  //   url: "/your-splat-file.spz",
  //   position: [0, 0, 0],
  //   rotation: [Math.PI, 0, 0],
  //   scale: [1, 1, 1],
  // },
];
