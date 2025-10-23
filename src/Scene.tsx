import { useRef } from "react";
import type { BVHEcctrlApi } from "bvhecctrl";

import { FPSCamera } from "./camera/FPSCamera";
import { Player } from "./player/Player";
import { Colliders } from "./environment/Colliders";
import { SplatGroup } from "./splats/SplatGroup";

export const Scene = () => {
  const playerRef = useRef<BVHEcctrlApi>(null);

  return (
    <>
      <FPSCamera playerRef={playerRef} />
      <Player ref={playerRef} debug={false} position={[0, 1, 0]} />
      <Colliders />
      <SplatGroup />
    </>
  );
};
