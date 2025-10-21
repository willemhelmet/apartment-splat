import { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { SparkRenderer } from "../components/spark/SparkRenderer";
import { SPLATS } from "./config";
import { SplatScene } from "./SplatScene";

export function SplatGroup() {
  const renderer = useThree((state) => state.gl);

  const sparkRendererArgs = useMemo(() => {
    return {
      renderer,
      maxStdDev: Math.sqrt(5), // Performance optimization: reduce Gaussian fall-off
    };
  }, [renderer]);

  return (
    <SparkRenderer args={[sparkRendererArgs]}>
      {SPLATS.map((splatConfig) => (
        <SplatScene key={splatConfig.id} config={splatConfig} />
      ))}
    </SparkRenderer>
  );
}
