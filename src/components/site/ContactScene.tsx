import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Sphere } from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import * as THREE from "three";

function PulseRing() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 0.8) * 0.1;
    ref.current.scale.setScalar(pulse);
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.15 + Math.sin(t * 0.8) * 0.08;
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[2, 2.5, 64]} />
      <meshBasicMaterial color="#a78bfa" transparent side={THREE.DoubleSide} />
    </mesh>
  );
}

function FloatingOrbs() {
  const count = 4;
  const refs = useRef<THREE.Group[]>([]);

  const data = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      angle: (i / count) * Math.PI * 2,
      radius: 2 + Math.random() * 0.5,
      speed: 0.3 + Math.random() * 0.2,
      color: [ "#a78bfa", "#22d3ee", "#34d399", "#f472b6", "#fbbf24", "#7c3aed" ][i],
      yOff: Math.random() * 2,
    })),
  []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    data.forEach((d, i) => {
      const g = refs.current[i];
      if (g) {
        g.position.x = Math.cos(t * d.speed + d.angle) * d.radius;
        g.position.z = Math.sin(t * d.speed + d.angle) * d.radius;
        g.position.y = Math.sin(t * 0.5 + d.yOff) * 0.5;
      }
    });
  });

  return (
    <>
      {data.map((d, i) => (
        <group key={i} ref={(el) => { refs.current[i] = el!; }}>
          <mesh>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshBasicMaterial color={d.color} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Core() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.1;
    ref.current.rotation.y = t * 0.15;
  });

  return (
    <Float speed={0.5} floatIntensity={0.3}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#4c1d95"
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.9}
          distort={0.3}
          speed={0.8}
        />
      </mesh>
    </Float>
  );
}

function LightBeams() {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.05;
  });

  return (
    <group ref={ref}>
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 1.2, 0, Math.sin(angle) * 1.2]} rotation={[0, -angle, Math.PI / 4]}>
            <planeGeometry args={[0.02, 1.5]} />
            <meshBasicMaterial color="#a78bfa" transparent opacity={0.06} />
          </mesh>
        );
      })}
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#a78bfa" />
      <pointLight position={[-5, -3, 2]} intensity={1.5} color="#22d3ee" />
      <Core />
      <PulseRing />
      <FloatingOrbs />
      <LightBeams />
      <Environment preset="night" />
    </>
  );
}

export function ContactScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  );
}
