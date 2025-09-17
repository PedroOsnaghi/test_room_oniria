import { useGLTF, useTexture, Center, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import vertexShader from "./shaders/portal/vertex.glsl";
import fragmentShader from "./shaders/portal/fragment.glsl";
import { useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import { useControls } from "leva";
import { useDogAnimation } from "./hooks/dogAnimation";

const Room = () => {
  const { nodes } = useGLTF("./model/room.gltf");
  const texture_wall = useTexture("./model/wall_bake.jpg");
  const texture_object = useTexture("./model/object_bake.jpg");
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
  texture_wall.flipY = false;
  texture_object.flipY = false;
  console.log(nodes);

  return (
    <Center position={[0, 0.8, 0]}>
      <mesh geometry={nodes.walls.geometry} position={nodes.walls.position}>
        <meshBasicMaterial map={texture_wall} />
      </mesh>
      <mesh geometry={nodes.objects.geometry} position={nodes.objects.position}>
        <meshBasicMaterial map={texture_object} />
      </mesh>
      <primitive object={nodes.chair_handler} rotation={[0, 0.2, 0]} />
      <primitive object={nodes.led_ball} />

      <primitive object={nodes.dog_handler} ref={neckRef} />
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
        <Sparkles
          count={50}
          size={5}
          position={[-1.2, 3, -2.2]}
          scale={1.3}
          speed={0.4}
        />
      </mesh>

      <mesh
        geometry={nodes.neon_text.geometry}
        position={nodes.neon_text.position}
      >
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh
        geometry={nodes.light_bed.geometry}
        position={nodes.light_bed.position}
      >
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh
        geometry={nodes.floor_led.geometry}
        position={nodes.floor_led.position}
      >
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh geometry={nodes.led_1.geometry} position={nodes.led_1.position}>
        <meshBasicMaterial color="#e4a6ff" />
      </mesh>
      <mesh geometry={nodes.led_2.geometry} position={nodes.led_2.position}>
        <meshBasicMaterial color="#f8e8ff" />
      </mesh>

      <mesh
        geometry={nodes.pc_emissive.geometry}
        position={nodes.pc_emissive.position}
      >
        <meshBasicMaterial color="#7be9ff" />
      </mesh>
    </Center>
  );
};

export default Room;
