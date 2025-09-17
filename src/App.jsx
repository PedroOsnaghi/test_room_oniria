import { Canvas } from "@react-three/fiber";
import "./App.css";
import Experience from "./Experience";
import * as THREE from "three";

const App = () => {
  return (
    <Canvas
      gl={{
        outputColorSpace: THREE.SRGBColorSpace, // Importante
        toneMapping: THREE.NoToneMapping, // Para ver el bake 1:1
      }}
      camera={{ fov: 45, position: [-5, 2, 3.5] }}
    >
      <Experience />
    </Canvas>
  );
};

export default App;
