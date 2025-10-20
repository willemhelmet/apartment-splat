import BVHEcctrl from "bvhecctrl";
import { Sphere, KeyboardControls } from "@react-three/drei";
import { useRef } from "react";
export const Player = () => {
  const ecctrlRef = useRef(null);
  const keyboardMap = [
    { name: "forward", keys: ["ArrowUp", "KeyW"] },
    { name: "backward", keys: ["ArrowDown", "KeyS"] },
    { name: "leftward", keys: ["ArrowLeft", "KeyA"] },
    { name: "rightward", keys: ["ArrowRight", "KeyD"] },
    { name: "jump", keys: ["Space"] },
    { name: "run", keys: ["Shift"] },
  ];
  return (
    <>
      <KeyboardControls map={keyboardMap}>
        <BVHEcctrl ref={ecctrlRef}>
          <Sphere>
            <meshBasicMaterial color="red" />
          </Sphere>
        </BVHEcctrl>
      </KeyboardControls>
    </>
  );
};
