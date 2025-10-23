import { Box } from "@react-three/drei";
import { StaticCollider } from "bvhecctrl";

export function Colliders() {
  return (
    <>
      <StaticCollider>
        {/* Floor */}
        <Box scale={[100, 0.1, 100]} position={[0, -0.05, 0]} visible={false} />

        {/* Permanent Walls */}
        <Box
          scale={[1.65, 2, 0.1]}
          position={[0.5, 2, 0.25]}
          rotation={[0, Math.PI * 0.5, 0]}
          visible={false}
        />
        <Box
          scale={[12, 2, 0.1]}
          position={[-0.5, 2, -2]}
          rotation={[0, Math.PI * 0.5, 0]}
          visible={false}
        />
        <Box
          scale={[2, 2, 0.1]}
          position={[1.4, 2, -0.3]}
          rotation={[0, 0, 0]}
          visible={false}
        />
        <Box
          scale={[2, 2, 0.1]}
          position={[1.4, 2, -0.3]}
          rotation={[0, 0, 0]}
          visible={false}
        />
        <Box
          position={[1.9, 2, 1]}
          rotation={[0, 0, 0]}
          scale={[2.5, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[2.9, 2, 1.8]}
          rotation={[0, Math.PI * 0.5, 0]}
          scale={[1, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[2.4, 2, 2.3]}
          rotation={[0, 0, 0]}
          scale={[0.9, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[2, 2, 2.6]}
          rotation={[0, Math.PI * 0.5, 0]}
          scale={[0.8, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[1.2, 2, 3]}
          rotation={[0, 0, 0]}
          scale={[1.4, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[0.5, 2, 2.6]}
          rotation={[0, Math.PI * 0.5, 0]}
          scale={[1.7, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[0, 2, 3.5]}
          rotation={[0, 0, 0]}
          scale={[1, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[0.2, 2, -7.5]}
          rotation={[0, 0, 0]}
          scale={[1.2, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[2.7, 2, -7.5]}
          rotation={[0, 0, 0]}
          scale={[1.4, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[3.8, 2, -4.3]}
          rotation={[0, Math.PI * 0.5, 0]}
          scale={[7, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[0.5, 2, -2.3]}
          rotation={[0, Math.PI * 0.5, 0]}
          scale={[2.2, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[3.2, 2, -0.8]}
          rotation={[0, 0.8, 0]}
          scale={[1.3, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[2.2, 2, -3.1]}
          rotation={[0, 0, 0]}
          scale={[3.6, 2, 1]}
          visible={false}
        />
      </StaticCollider>
    </>
  );
}
