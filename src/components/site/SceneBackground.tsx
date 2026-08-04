import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function useScroll() {
  const ref = useRef({ current: 0, target: 0 });
  useFrame(() => {
    const scrollHeight = document.body.scrollHeight - window.innerHeight;
    const st = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
    ref.current.target = st;
    ref.current.current += (ref.current.target - ref.current.current) * 0.05;
  });
  return ref;
}

function ParticleField({ count = 400 }) {
  const meshRef = useRef<THREE.Points>(null);
  const scroll = useScroll();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#a78bfa"),
      new THREE.Color("#22d3ee"),
      new THREE.Color("#34d399"),
    ];
    for (let i = 0; i < count; i++) {
      const radius = 5 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
      const c = palette[i % 3];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((_, dt) => {
    if (!meshRef.current) return;
    const s = scroll.current;
    meshRef.current.rotation.y += dt * 0.02;
    meshRef.current.rotation.x = Math.sin(s.current * Math.PI * 2) * 0.08;
    meshRef.current.position.y = -s.current * 8;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function MorphingSphere() {
  const ref = useRef<THREE.Mesh>(null);
  const scroll = useScroll();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const s = scroll.current;
    ref.current.rotation.x = t * 0.1 + s.current * 0.5;
    ref.current.rotation.y = t * 0.15 + s.current * 0.3;
    ref.current.position.y = Math.sin(t * 0.2) * 0.5 - s.current * 12;
    ref.current.scale.setScalar(1 + Math.sin(t * 0.3) * 0.05);
  });

  return (
    <Float speed={0.5} floatIntensity={0.5}>
      <mesh ref={ref} position={[0, 0, -8]}>
        <sphereGeometry args={[2.5, 24, 24]} />
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#4c1d95"
          emissiveIntensity={0.2}
          roughness={0.1}
          metalness={0.8}
          distort={0.4}
          speed={1}
          transparent
          opacity={0.2}
        />
      </mesh>
    </Float>
  );
}

function FloatingRings() {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame((_, dt) => {
    if (!groupRef.current) return;
    const s = scroll.current;
    groupRef.current.rotation.x += dt * 0.05;
    groupRef.current.rotation.y += dt * 0.08;
    groupRef.current.position.y = -s.current * 10;
  });

  const rings = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 4; i++) {
      arr.push({
        radius: 1.8 + i * 0.9,
        color: i % 2 === 0 ? "#a78bfa" : "#22d3ee",
        opacity: 0.1,
        tilt: i * 0.5,
      });
    }
    return arr;
  }, []);

  return (
    <group ref={groupRef} position={[0, 0, -5]}>
      {rings.map((r, i) => (
        <mesh key={i} rotation={[r.tilt, i * 0.5, 0]}>
          <ringGeometry args={[r.radius, r.radius + 0.02, 128]} />
          <meshBasicMaterial color={r.color} transparent opacity={r.opacity} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

function CameraController() {
  const { camera, mouse } = useThree();
  const scroll = useScroll();

  useFrame(() => {
    const s = scroll.current;
    camera.position.x += (mouse.x * 1.5 - camera.position.x) * 0.02;
    camera.position.y += (mouse.y * 1 + s.current * 3 - camera.position.y) * 0.02;
    camera.lookAt(0, s.current * -5, 0);
  });

  return null;
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#a78bfa" />
      <pointLight position={[-10, -5, 5]} intensity={1} color="#22d3ee" />
      <pointLight position={[0, -10, -5]} intensity={0.8} color="#34d399" />
      <ParticleField />
      <MorphingSphere />
      <FloatingRings />
      <Environment preset="night" />
      <CameraController />
    </>
  );
}

export function SceneBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas dpr={[1, 1]} camera={{ position: [0, 0, 10], fov: 60 }} gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}>
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
