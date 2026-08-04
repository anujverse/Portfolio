import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Sphere, Trail } from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import * as THREE from "three";

interface Milestone {
  color: string;
  emissive: string;
  shape: "sphere" | "icosahedron" | "torus" | "octahedron";
  position: [number, number, number];
  label: string;
}

const milestones: Milestone[] = [
  { color: "#fbbf24", emissive: "#92400e", shape: "sphere", position: [-2.5, 3.5, 0], label: "2020" },
  { color: "#34d399", emissive: "#065f46", shape: "icosahedron", position: [2.8, 1.8, -1.5], label: "2022" },
  { color: "#22d3ee", emissive: "#0e7490", shape: "torus", position: [-2.2, -0.5, -0.5], label: "2024" },
  { color: "#a78bfa", emissive: "#4c1d95", shape: "octahedron", position: [2.5, -2.8, 1], label: "2026" },
];

function shapeFromType(type: string, args: number[]) {
  switch (type) {
    case "sphere": return <sphereGeometry args={args as [number, number, number]} />;
    case "icosahedron": return <icosahedronGeometry args={args as [number, number]} />;
    case "torus": return <torusGeometry args={args as [number, number, number, number]} />;
    case "octahedron": return <octahedronGeometry args={args as [number, number]} />;
    default: return <sphereGeometry args={args as [number, number, number]} />;
  }
}

function MilestoneNode({ m, index }: { m: Milestone; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * 0.2 * (index % 2 === 0 ? 1 : -1);
    meshRef.current.rotation.y = t * 0.3 * (index % 2 === 0 ? -1 : 1);
    meshRef.current.position.y = m.position[1] + Math.sin(t * 0.5 + index) * 0.15;
    if (glowRef.current) {
      glowRef.current.position.y = meshRef.current.position.y;
      const scale = 1 + Math.sin(t * 0.8 + index) * 0.05;
      glowRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group>
      <Trail width={0.15} length={4} color={m.color} attenuation={(t) => t * t}>
        <Float speed={0.5} floatIntensity={0.3}>
          <mesh ref={meshRef} position={m.position}>
            {shapeFromType(m.shape, m.shape === "torus" ? [0.45, 0.15, 12, 24] : m.shape === "sphere" ? [0.5, 12, 12] : [0.5, 0])}
            <meshStandardMaterial
              color={m.color}
              emissive={m.emissive}
              emissiveIntensity={0.8}
              metalness={0.9}
              roughness={0.15}
            />
          </mesh>
        </Float>
      </Trail>
      <mesh ref={glowRef} position={m.position}>
        <sphereGeometry args={[0.7, 8, 8]} />
        <meshBasicMaterial color={m.color} transparent opacity={0.08} />
      </mesh>
      <pointLight position={m.position} intensity={1.5} color={m.color} distance={4} />
    </group>
  );
}

function ConnectingPath() {
  const lineRef = useRef<THREE.Mesh>(null);
  const curveRef = useRef<THREE.CatmullRomCurve3 | null>(null);

  const points = useMemo(() => {
    return milestones.map((m) => new THREE.Vector3(m.position[0], m.position[1], m.position[2]));
  }, []);

  const curvePoints = useMemo(() => {
    if (points.length < 2) return [];
    const curve = new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.5);
    curveRef.current = curve;
    return curve.getPoints(100);
  }, [points]);

  useFrame((state) => {
    if (!lineRef.current) return;
    const t = state.clock.elapsedTime;
    (lineRef.current.material as THREE.MeshBasicMaterial).opacity = 0.15 + Math.sin(t * 0.5) * 0.08;
  });

  if (curvePoints.length < 2) return null;

  const positions = new Float32Array(curvePoints.length * 3);
  curvePoints.forEach((p, i) => {
    positions[i * 3] = p.x;
    positions[i * 3 + 1] = p.y;
    positions[i * 3 + 2] = p.z;
  });

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#a78bfa" transparent opacity={0.15} linewidth={1} />
    </line>
  );
}

function OrbitingParticles({ count = 100 }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1 + Math.random() * 4;
      const height = 4 - Math.random() * 8;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, [count]);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#a78bfa" transparent opacity={0.2} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function LightBeams() {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.03;
  });

  return (
    <group ref={ref}>
      {Array.from({ length: 4 }).map((_, i) => {
        const angle = (i / 4) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 4, i * 2 - 3, Math.sin(angle) * 4]} rotation={[0, -angle, Math.PI / 3]}>
            <planeGeometry args={[0.02, 1.5]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.03} />
          </mesh>
        );
      })}
    </group>
  );
}

function JourneyContent() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 5]} intensity={2} color="#a78bfa" />
      <pointLight position={[0, -5, -3]} intensity={1.5} color="#22d3ee" />
      {milestones.map((m, i) => (
        <MilestoneNode key={i} m={m} index={i} />
      ))}
      <ConnectingPath />
      <OrbitingParticles />
      <LightBeams />
      <Environment preset="night" />
    </>
  );
}

export function JourneyScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.5, 7], fov: 50 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Suspense fallback={null}>
        <JourneyContent />
      </Suspense>
    </Canvas>
  );
}
