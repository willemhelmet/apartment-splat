import { useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { SparkRenderer } from "../components/spark/SparkRenderer";
import { SplatMesh } from "../components/spark/SplatMesh";
import type { SplatMesh as SparkSplatMesh } from "@sparkjsdev/spark";
import type { SplatConfig } from "./config";

interface SplatSceneProps {
  config: SplatConfig;
}

export function SplatScene({ config }: SplatSceneProps) {
  const renderer = useThree((state) => state.gl);
  const splatRef = useRef<SparkSplatMesh>(null);

  const sparkRendererArgs = useMemo(() => {
    return {
      renderer,
      maxStdDev: Math.sqrt(5), // Performance optimization: reduce Gaussian fall-off
    };
  }, [renderer]);

  const splatMeshArgs = useMemo(
    () =>
      ({
        url: config.url,
      }) as const,
    [config.url],
  );

  return (
    <SparkRenderer args={[sparkRendererArgs]}>
      <group
        position={config.position}
        rotation={config.rotation}
        scale={config.scale}
      >
        <SplatMesh ref={splatRef} args={[splatMeshArgs]} />
      </group>
    </SparkRenderer>
  );
}
