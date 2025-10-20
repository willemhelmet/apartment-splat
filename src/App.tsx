import { Canvas } from "@react-three/fiber";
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

      {/* Mobile touch controls - only show on small screens */}
      {isMobile && <Joystick />}
    </div>
  );
}

export default App;
