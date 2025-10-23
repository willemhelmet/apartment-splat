import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Loader, Stats } from "@react-three/drei";
import { Scene } from "./Scene.tsx";
import { Joystick } from "bvhecctrl";
import { useWindowSize } from "./hooks/useWindowSize";
import { CameraToggleButton } from "./components/ui/CameraToggleButton";
import { StatsToggleButton } from "./components/ui/StatsToggleButton";

function App() {
  const { isMobile } = useWindowSize();
  const [cameraMode, setCameraMode] = useState<"orbit" | "fps">("orbit");
  const [showStats, setShowStats] = useState(false);

  const toggleCameraMode = () => {
    setCameraMode((prev) => (prev === "orbit" ? "fps" : "orbit"));
  };

  const toggleStats = () => {
    setShowStats((prev) => !prev);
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
      <StatsToggleButton showStats={showStats} onToggle={toggleStats} />
      {showStats && <Stats />}
    </div>
  );
}

export default App;
