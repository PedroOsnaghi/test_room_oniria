import { Center, Sparkles } from "@react-three/drei";

export default function Spark() {
  return (
    <Center>
      <Sparkles
        scale={[3, 3, 4]}
        size={4}
        sizeAttenuation={true}
        speed={0.2}
        count={300}
        position={[-2.2, 2.3, -1.8]}
        color={"#ffffff"}
        opacity={0.5}
        depthWrite={false}
        transparent={true}
      />
    </Center>
  );
}
