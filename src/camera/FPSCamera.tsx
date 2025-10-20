import { useEffect, useRef } from "react";
import { CameraControls } from "@react-three/drei";
import type { BVHEcctrlApi } from "bvhecctrl";
import { useCameraFollow } from "./useCameraFollow";

interface FPSCameraProps {
  playerRef: React.MutableRefObject<BVHEcctrlApi | null>;
  eyeHeight?: number;
}

export function FPSCamera({ playerRef, eyeHeight = 1.6 }: FPSCameraProps) {
  const cameraRef = useRef<CameraControls>(null);

  // Initialize FPS camera setup on first user interaction
  useEffect(() => {
    const handleFirstClick = () => {
      if (cameraRef.current) {
        // Enable pointer lock for FPS mouse look
        cameraRef.current.lockPointer();

        // Set camera to very close distance for first-person view
        // This zooms the camera in to ~0.01 units from the player
        if (cameraRef.current.distance > 0.1) {
          cameraRef.current.dolly(cameraRef.current.distance - 0.02, false);
        }
      }
    };

    // Listen for any click to enable pointer lock
    window.addEventListener("click", handleFirstClick, { once: true });

    return () => {
      window.removeEventListener("click", handleFirstClick);
    };
  }, []);

  // Follow player at eye level
  useCameraFollow({ cameraRef, playerRef, eyeHeight });

  return <CameraControls ref={cameraRef} />;
}
