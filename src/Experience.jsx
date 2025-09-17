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
      controls.current.fitToBox(
        new THREE.Box3().setFromCenterAndSize(
          new THREE.Vector3(-1.2, 0.8, -3.0),
          new THREE.Vector3(2, 2, 3)
        ),
        true
      );
      controls.current?.rotate(3, 1, true);
    }),
    ordenador: button(() => {
      controls.current?.reset(true);
      controls.current?.fitToBox(
        new THREE.Box3().setFromCenterAndSize(
          new THREE.Vector3(2.5, 0.2, -1),
          new THREE.Vector3(1, 1, 2)
        ),
        true
      );
      controls.current?.rotate(0.7, 5, true);
    }),
    "🐶perrito": button(() => {
      controls.current?.reset(true);
      controls.current?.fitToBox(
        new THREE.Box3().setFromCenterAndSize(
          new THREE.Vector3(0, -0.8, 3),
          new THREE.Vector3(1, 1, 1)
        ),
        true
      );
      controls.current?.rotate(0.7, -0.5, true);
    }),
  });

  return (
    <>
      <CameraControls
        ref={controls}
        makeDefault
        maxPolarAngle={THREE.MathUtils.degToRad(85)}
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
    </>
  );
};

export default Experience;
