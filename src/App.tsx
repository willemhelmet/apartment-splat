import { Canvas } from "@react-three/fiber";
import { Scene } from "./Scene.tsx";

function App() {
  return (
    <div className="flex h-screen w-screen">
      <Canvas gl={{ antialias: false }}>
        <Scene />
      </Canvas>
    </div>
  );
}

export default App;
