import { Canvas } from "@react-three/fiber";
import { Loader, Stats } from "@react-three/drei";
import { Scene } from "./Scene.tsx";
import { Joystick } from "bvhecctrl";
import { useWindowSize } from "./hooks/useWindowSize";

function App() {
  const { isMobile } = useWindowSize();

  return (
    <div className="flex h-screen w-screen">
      <Canvas gl={{ antialias: false, pixelRatio: 1 }}>
        <Scene />
      </Canvas>

      <Loader />
      {/* Mobile touch controls - only show on small screens */}
      {isMobile && <Joystick />}
      <Stats />
    </div>
  );
}

export default App;
