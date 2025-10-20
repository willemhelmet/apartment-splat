import { useRef } from "react";
import type { BVHEcctrlApi } from "bvhecctrl";

import { FPSCamera } from "./camera/FPSCamera";
import { Player } from "./player/Player";
import { Floor } from "./environment/Floor";
import { DebugHelpers } from "./environment/DebugHelpers";
import { SplatGroup } from "./splats/SplatGroup";

export const Scene = () => {
  const playerRef = useRef<BVHEcctrlApi>(null);

  return (
    <>
      <FPSCamera playerRef={playerRef} />
      <Player ref={playerRef} debug={true} position={[0, 1, 0]} />
      <Floor />
      <SplatGroup />
      <DebugHelpers />
    </>
  );
};
