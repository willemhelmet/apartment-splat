import { useEffect, useRef, useMemo } from "react";

import { Mesh } from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { Box, CameraControls } from "@react-three/drei";

import { SparkRenderer } from "./components/spark/SparkRenderer";
import { SplatMesh } from "./components/spark/SplatMesh";
import type { SplatMesh as SparkSplatMesh } from "@sparkjsdev/spark";

import { StaticCollider, type BVHEcctrlApi } from "bvhecctrl";
import { Player } from "./components/player/Player";

export const Scene = () => {
  const renderer = useThree((state) => state.gl);
  const splat = useRef<SparkSplatMesh>(null);

  const box = useRef<Mesh>(null);
  const camera = useRef<CameraControls>(null);
  const player = useRef<BVHEcctrlApi>(null);

  // Memoize the elements inside the `<SparkRenderer />` `args` prop so that we,
  // don't re-create the `<SparkRenderer />` on every render
  const sparkRendererArgs = useMemo(() => {
    return { renderer };
  }, [renderer]);

  useEffect(() => {
    if (box.current) {
      console.log(box.current);
    }
  }, [box]);

  // Initialize FPS camera setup on first user interaction
  useEffect(() => {
    const handleFirstClick = () => {
      if (camera.current) {
        // Enable pointer lock for FPS mouse look
        camera.current.lockPointer();

        // Set camera to very close distance for first-person view
        // This zooms the camera in to ~0.01 units from the player
        if (camera.current.distance > 0.1) {
          camera.current.dolly(camera.current.distance - 0.02, false);
        }
      }
    };

    // Listen for any click to enable pointer lock
    window.addEventListener("click", handleFirstClick, { once: true });

    return () => {
      window.removeEventListener("click", handleFirstClick);
    };
  }, []);

  const splatMeshArgs = useMemo(
    () =>
      ({
        url: "/workout_room_no_sh.spz",
      }) as const,
    [],
  );

  useFrame(() => {
    if (camera.current && player.current !== null) {
      // Position camera at eye level (1.6 units above player position)
      camera.current.moveTo(
        player.current.group!.position.x,
        player.current.group!.position.y + 1.6,
        player.current.group!.position.z,
        false,
      );
    }
  });

  return (
    <>
      <axesHelper position={[0, 0, 0]}></axesHelper>
      <CameraControls ref={camera} />
      <SparkRenderer args={[sparkRendererArgs]}>
        <group
          rotation={[Math.PI, 0, 0]}
          scale={[1.3, 1.3, 1.3]}
          position={[0, 0.75, 0]}
        >
          <SplatMesh ref={splat} args={[splatMeshArgs]} />
        </group>
      </SparkRenderer>
      <StaticCollider>
        <Box scale={[100, 0.1, 100]} position={[0, -0.05, 0]}>
          <meshBasicMaterial transparent opacity={0} color={"yellow"} />
        </Box>
      </StaticCollider>
      <Player ref={player} debug={true} position={[0, 1, 0]} />
    </>
  );
};
