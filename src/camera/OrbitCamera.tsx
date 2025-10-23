import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

export function OrbitCamera() {
  const { camera } = useThree();

  // Set initial camera position for a nice view of the splat
  useEffect(() => {
    camera.position.set(5, 3, 5);
    camera.lookAt(0, 0.75, 0); // Look at the splat position
  }, [camera]);

  return (
    <OrbitControls
      enableDamping
      dampingFactor={0.05}
      target={[0, 0.75, 0]} // Orbit around the splat
      minDistance={2}
      maxDistance={20}
      maxPolarAngle={Math.PI / 2} // Prevent camera from going below ground
    />
  );
}
