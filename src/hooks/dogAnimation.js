// useDogAnimation.js
import * as THREE from "three";
import { useRef, useEffect } from "react";

/** Easing helpers */
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const easeOutCubic = (t) => 1.0 - Math.pow(1.0 - t, 3.0);
const easeInOutCubic = (t) =>
  t < 0.5 ? 4.0 * t * t * t : 1.0 - Math.pow(-2.0 * t + 2.0, 3.0) / 2.0;

/**
 * Anima el "cuello" oscilando: centro -> +A (easeOut) -> -A (easeInOut) -> 0 (easeInOut) -> rest
 *
 * @param {React.RefObject<THREE.Object3D>} neckRef  Ref del nodo (Empty/cuello)
 * @param {{
 *   angle?: number,     // grados (±A)
 *   D_right?: number,   // seg: 0 -> +A
 *   D_left?: number,    // seg: +A -> -A
 *   D_center?: number,  // seg: -A -> 0
 *   T_rest?: number,    // seg: pausa en 0
 *   paused?: boolean    // arranca en pausa
 * }} cfg
 * @returns {{
 *   update: (dt:number)=>void,
 *   reset: ()=>void,
 *   setPaused: (v:boolean)=>void,
 *   setAngle: (deg:number)=>void,
 *   setConfig: (partial:Partial<cfg>)=>void,
 *   syncBase: ()=>void
 * }}
 */
export function useDogAnimation(
  neckRef,
  {
    angle = 30,
    D_right = 0.8,
    D_left = 2.0,
    D_center = 0.8,
    T_rest = 2.0,
    paused = false,
  } = {}
) {
  // Config viva (se puede mutar en caliente)
  const cfgRef = useRef({ angle, D_right, D_left, D_center, T_rest, paused });

  // Quaternion base (tilt original del cuello)
  const baseQuatRef = useRef(new THREE.Quaternion());

  // Objetos temporales para evitar allocs por frame
  const qTmpRef = useRef(new THREE.Quaternion());
  const axisYRef = useRef(new THREE.Vector3(0, 1, 0));

  // Máquina de estados
  const stRef = useRef({
    phase: "toRight", // 'toRight' -> 'toLeft' -> 'toCenter' -> 'rest'
    t: 0,
    angle: 0,
    initialized: false,
  });

  // Si cambia el objeto referenciado (mount/reload), capturamos la base
  useEffect(() => {
    stRef.current.initialized = false;
  }, [neckRef.current]);

  // API
  const setPaused = (v) => (cfgRef.current.paused = !!v);
  const setAngle = (deg) => (cfgRef.current.angle = deg);
  const setConfig = (partial) => Object.assign(cfgRef.current, partial);

  const syncBase = () => {
    const neck = neckRef.current;
    if (!neck) return;
    baseQuatRef.current.copy(neck.quaternion);
    stRef.current.initialized = true;
  };

  const reset = () => {
    stRef.current.phase = "toRight";
    stRef.current.t = 0;
    stRef.current.angle = 0;
    // re-aplicar base inmediatamente si existe el cuello
    const neck = neckRef.current;
    if (neck) {
      neck.quaternion.copy(baseQuatRef.current);
    }
  };

  const update = (neckRef, dt) => {
    const neck = neckRef.current;
    if (!neck) return;
    if (!stRef.current.initialized) syncBase(); // toma tilt original una sola vez
    if (cfgRef.current.paused) return;

    const s = stRef.current;
    const { D_right, D_left, D_center, T_rest } = cfgRef.current;
    const A = THREE.MathUtils.degToRad(cfgRef.current.angle);

    s.t += dt;

    let from = 0,
      to = 0,
      u = 0,
      eased = 0;

    if (s.phase === "toRight") {
      from = 0;
      to = +A;
      u = clamp01(s.t / D_right);
      eased = easeOutCubic(u);
      s.angle = THREE.MathUtils.lerp(from, to, eased);
      if (u >= 1) {
        s.phase = "toLeft";
        s.t = 0;
      }
    } else if (s.phase === "toLeft") {
      from = +A;
      to = -A;
      u = clamp01(s.t / D_left);
      eased = easeInOutCubic(u);
      s.angle = THREE.MathUtils.lerp(from, to, eased);
      if (u >= 1) {
        s.phase = "toCenter";
        s.t = 0;
      }
    } else if (s.phase === "toCenter") {
      from = -A;
      to = 0;
      u = clamp01(s.t / D_center);
      eased = easeInOutCubic(u);
      s.angle = THREE.MathUtils.lerp(from, to, eased);
      if (u >= 1) {
        s.phase = "rest";
        s.t = 0;
      }
    } else if (s.phase === "rest") {
      s.angle = 0;
      if (s.t >= T_rest) {
        s.phase = "toRight";
        s.t = 0;
      }
    }

    // base * rotación local Y (no perdemos tilt original)
    const q = qTmpRef.current.setFromAxisAngle(axisYRef.current, s.angle);
    neck.quaternion.copy(baseQuatRef.current).multiply(q);
  };

  return { update, reset, setPaused, setAngle, setConfig, syncBase };
}
