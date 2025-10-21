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
          position={[2.900000000000001, 2, 1.8]}
          rotation={[0, Math.PI * 0.5, 0]}
          scale={[1, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[2.4, 2, 2.300000000000001]}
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
          position={[1.2000000000000002, 2, 3.0000000000000018]}
          rotation={[0, 0, 0]}
          scale={[1.4000000000000004, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[0.5000000000000001, 2, 2.6]}
          rotation={[0, Math.PI * 0.5, 0]}
          scale={[1.7, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[0, 2, 3.500000000000002]}
          rotation={[0, 0, 0]}
          scale={[1, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[0.20000000000000015, 2, -7.499999999999993]}
          rotation={[0, 0, 0]}
          scale={[1.2000000000000002, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[2.700000000000001, 2, -7.5]}
          rotation={[0, 0, 0]}
          scale={[1.4000000000000004, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[3.8000000000000016, 2, -4.300000000000001]}
          rotation={[0, Math.PI * 0.5, 0]}
          scale={[7, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[0.5000000000000001, 2, -2.3000000000000003]}
          rotation={[0, Math.PI * 0.5, 0]}
          scale={[2.200000000000001, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[3.2, 2, -0.8]}
          rotation={[0, 0.8, 0]}
          scale={[1.3, 2, 0.1]}
          visible={false}
        />
        <Box
          position={[2.2000000000000006, 2, -3.1000000000001102]}
          rotation={[0, 0, 0]}
          scale={[3.6000000000000023, 2, 0.9999999999999999]}
          visible={false}
        />
      </StaticCollider>
    </>
  );
}
