import { useGLTF, Center, Sparkles } from "@react-three/drei";
import vertexShader from "./shaders/portal/vertex.glsl";
import fragmentShader from "./shaders/portal/fragment.glsl";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { useControls } from "leva";
import { useDogAnimation } from "./hooks/dogAnimation";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { useMemo } from "react";
import { useEffect } from "react";
import * as THREE from "three";

const Room = () => {
  //loader
  const gl = useThree((state) => state.gl);
  // const { nodes } = useGLTF(
  //   "./model/opt/room1-opt.glb",
  //   true,
  //   true,
  //   (loader) => {
  //     const ktx2Loader = new KTX2Loader();
  //     ktx2Loader.setTranscoderPath("./basis/");
  //     ktx2Loader.detectSupport(gl);
  //     loader.setKTX2Loader(ktx2Loader);
  //     return loader;
  //   }
  // );

  const { nodes } = useGLTF("./model/room1.gltf");
  const shaderMartRef = useRef();
  const neckRef = useRef();
  const coolerRef = useRef();
  const { update } = useDogAnimation(neckRef, {
    angle: 30,
    D_right: 0.8,
    D_left: 2,
    D_center: 0.8,
    T_rest: 2.0,
  });

  //debug leva
  const { portalRadius, portalDensity, portalAngle } = useControls("Portal", {
    portalRadius: {
      value: 1.0,
      min: 0,
      max: 3,
      step: 0.1,
      onChange: (v) => {
        shaderMartRef.current.uniforms.uRadius.value = v;
      },
    },
    portalDensity: {
      value: 3.9,
      min: 0,
      max: 10,
      step: 0.1,
      onChange: (v) => {
        shaderMartRef.current.uniforms.uDensity.value = v;
      },
    },
    portalAngle: {
      value: 3.0,
      min: 0,
      max: 10,
      step: 0.1,
      onChange: (v) => {
        shaderMartRef.current.uniforms.uAngle.value = v;
      },
    },
    portalAlpha: {
      value: 1.0,
      min: 0,
      max: 1,
      step: 0.01,
      onChange: (v) => {
        shaderMartRef.current.uniforms.uPortalAlpha.value = v;
      },
    },
    portalHue: {
      value: 0.74,
      min: 0,
      max: 1,
      step: 0.01,
      onChange: (v) => {
        shaderMartRef.current.uniforms.uHue.value = v;
      },
    },
    portalSaturation: {
      value: 0.58,
      min: 0,
      max: 1,
      step: 0.01,
      onChange: (v) => {
        shaderMartRef.current.uniforms.uSaturation.value = v;
      },
    },
    portalRadiusFactor: {
      value: 1.5,
      min: 0,
      max: 3,
      step: 0.01,
      onChange: (v) => {
        shaderMartRef.current.uniforms.uRadiusFactor.value = v;
      },
    },
    portalGainOffset: {
      value: 0.5,
      min: -1,
      max: 1,
      step: 0.01,
      onChange: (v) => {
        shaderMartRef.current.uniforms.uGainOffset.value = v;
      },
    },
    portalGainScale: {
      value: 3.0,
      min: 0,
      max: 10,
      step: 0.01,
      onChange: (v) => {
        shaderMartRef.current.uniforms.uGainScale.value = v;
      },
    },
  });

  useFrame((state, delta) => {
    shaderMartRef.current.uniforms.uTime.value += delta;
  });

  // llamamos al hook de animación del perro
  useFrame((_, dt) => {
    update(neckRef, dt);
    coolerRef.current.rotation.z += dt * Math.PI * 2.0;
  });

  //materials
  const emissiveMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
      }),
    []
  );

  useEffect(() => {
    if (nodes.led_1)
      nodes.led_1.material = new THREE.MeshBasicMaterial({ color: "#e58aff" });
    if (nodes.led_2)
      nodes.led_2.material = new THREE.MeshBasicMaterial({
        color: "#f9e3ff",
      });
    if (nodes.led_ball) nodes.led_ball.material = emissiveMaterial;
    if (nodes.light_bed) nodes.light_bed.material = emissiveMaterial;
    if (nodes.neon_text) nodes.neon_text.material = emissiveMaterial;
    if (nodes.pc_emissive)
      nodes.pc_emissive.material = new THREE.MeshBasicMaterial({
        color: "#76eaff",
      });
  }, []);

  console.log(nodes);

  return (
    <Center position={[0, 0.8, 0]}>
      <primitive object={nodes.walls} />
      <primitive object={nodes.objects} />
      <primitive object={nodes.chair_handler} />
      <primitive object={nodes.led_1} />
      <primitive object={nodes.led_2} />
      <primitive object={nodes.led_ball} />
      <primitive object={nodes.light_bed} />
      <primitive object={nodes.neon_text} />
      <primitive object={nodes.dog_handler} ref={neckRef} />
      <primitive object={nodes.pc_emissive} />
      <primitive object={nodes.cooler} ref={coolerRef} />
      <mesh position={nodes.portal.position} geometry={nodes.portal.geometry}>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          ref={shaderMartRef}
          uniforms={{
            uTime: { value: 0 },
            uPortalAlpha: { value: 1.0 },
            uDensity: { value: 3.9 },
            uRadius: { value: 1.4 },
            uAngle: { value: 3.0 },
            uHue: { value: 0.74 },
            uSaturation: { value: 0.58 },
            uRadiusFactor: { value: 1.5 },
            uGainOffset: { value: 0.5 },
            uGainScale: { value: 3.0 },
          }}
        />
      </mesh>
      <Sparkles
        count={50}
        size={5}
        position={[-1.2, 3, -2.2]}
        scale={1.3}
        speed={0.4}
      />
    </Center>
  );
};

export default Room;
