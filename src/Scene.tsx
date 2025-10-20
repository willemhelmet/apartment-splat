import { useEffect, useRef, useMemo } from "react";

import { Mesh } from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { Box, CameraControls } from "@react-three/drei";

import { SparkRenderer } from "./components/spark/SparkRenderer";
import { SplatMesh } from "./components/spark/SplatMesh";
import type { SplatMesh as SparkSplatMesh } from "@sparkjsdev/spark";

import { StaticCollider } from "bvhecctrl";
import { Player } from "./components/player/Player";

export const Scene = () => {
  const renderer = useThree((state) => state.gl);
  const splat = useRef<SparkSplatMesh>(null);

  const box = useRef<Mesh>(null);
  const camera = useRef(null);
  const player = useRef(null);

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
  const splatMeshArgs = useMemo(
    () =>
      ({
        url: "/workout_room_no_sh.spz",
      }) as const,
    [],
  );

  useFrame(() => {
    if (camera.current && player.curent) {
      camera.current.moveTo(
        player.current.group.position.x,
        player.current.group.position.y + 0.3,
        player.current.group.position.z,
        true,
      );
    }
  });

  return (
    <>
      <CameraControls ref={camera} />
      <SparkRenderer args={[sparkRendererArgs]}>
        <group rotation={[Math.PI, 0, 0]}>
          <SplatMesh ref={splat} args={[splatMeshArgs]} />
        </group>
      </SparkRenderer>
      <StaticCollider>
        <Box scale={[5, 1, 5]} position={[0, -1, 0]}>
          <meshBasicMaterial color="pink" />
        </Box>
      </StaticCollider>
      <Player ref={player} />
    </>
  );
};
