import { CameraControls, CameraControlsImpl } from "@react-three/drei";
import * as THREE from "three";
import Room from "./Room";

import { useRef } from "react";
import { button, useControls } from "leva";

const { ACTION } = CameraControlsImpl;

const Experience = () => {
  const controls = useRef();
  const portalBoxRef = useRef();
  const pcRef = useRef();
  const dogRef = useRef();

  useControls("LookAt", {
    reset: button(() => {
      controls.current?.reset(true);
    }),
    portal: button(() => {
      controls.current?.reset(true);
      controls.current?.fitToBox(portalBoxRef.current, true);
      controls.current?.rotate(1, 0, true);
    }),
    ordenador: button(() => {
      controls.current?.reset(true);
      controls.current?.fitToBox(pcRef.current, true);
      controls.current?.rotate(-1, 1, true);
    }),
    "🐶perrito": button(() => {
      controls.current?.reset(true);
      controls.current?.fitToBox(dogRef.current, true);
      controls.current?.rotate(-1, -0.5, true);
    }),
  });

  return (
    <>
      <CameraControls
        ref={controls}
        makeDefault
        maxPolarAngle={THREE.MathUtils.degToRad(75)}
        minPolarAngle={THREE.MathUtils.degToRad(45)}
        maxAzimuthAngle={THREE.MathUtils.degToRad(0)}
        minAzimuthAngle={THREE.MathUtils.degToRad(-80)}
        mouseButtons={{
          right: ACTION.ROTATE,
          left: ACTION.ROTATE,
        }}
      />
      <color attach="background" args={["#000000"]} />
      <Room />
      <mesh
        ref={portalBoxRef}
        position={[-1.2, 0.5, -3.0]}
        scale={2.0}
        rotation-y={Math.PI / 5}
        visible={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="red" wireframe />
      </mesh>
      <mesh ref={pcRef} position={[2.5, -0.01, -1]} scale={2.0} visible={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="red" wireframe />
      </mesh>
      <mesh ref={dogRef} position={[0, -0.8, 2.5]} scale={1.5} visible={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="red" wireframe />
      </mesh>
    </>
  );
};

export default Experience;
