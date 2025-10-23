import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Loader, Stats } from "@react-three/drei";
import { Scene } from "./Scene.tsx";
import { Joystick } from "bvhecctrl";
import { useWindowSize } from "./hooks/useWindowSize";
import { CameraToggleButton } from "./components/ui/CameraToggleButton";

function App() {
  const { isMobile } = useWindowSize();
  const [cameraMode, setCameraMode] = useState<"orbit" | "fps">("orbit");

  const toggleCameraMode = () => {
    setCameraMode((prev) => (prev === "orbit" ? "fps" : "orbit"));
  };

  return (
    <div className="flex h-screen w-screen">
      <Canvas gl={{ antialias: false, pixelRatio: 1 }}>
        <Scene cameraMode={cameraMode} />
      </Canvas>

      <Loader />
      {/* Mobile touch controls - only show on small screens and in FPS mode */}
      {isMobile && cameraMode === "fps" && <Joystick />}
      <CameraToggleButton mode={cameraMode} onToggle={toggleCameraMode} />
      <Stats />
    </div>
  );
}

export default App;
