import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Text } from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import * as THREE from "three";

const skillColors = {
  Frontend: "#a78bfa",
  "3D": "#22d3ee",
  AI: "#34d399",
  Backend: "#f472b6",
  Cloud: "#fbbf24",
};

const skillsData = [
  { name: "React", level: 96, cat: "Frontend" },
  { name: "R3F", level: 90, cat: "3D" },
  { name: "AI", level: 88, cat: "AI" },
  { name: "Node", level: 88, cat: "Backend" },
  { name: "Cloud", level: 85, cat: "Cloud" },
  { name: "TS", level: 94, cat: "Frontend" },
  { name: "Motion", level: 92, cat: "3D" },
  { name: "LLM", level: 84, cat: "AI" },
  { name: "Rust", level: 66, cat: "Backend" },
  { name: "Edge", level: 92, cat: "Cloud" },
];

function SkillOrb({ skill, index, total }: { skill: typeof skillsData[0]; index: number; total: number }) {
  const ref = useRef<THREE.Group>(null);
  const angle = (index / total) * Math.PI * 2;
  const radius = 3.2;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.x = Math.cos(angle + t * 0.05) * radius;
    ref.current.position.z = Math.sin(angle + t * 0.05) * radius;
    ref.current.position.y = Math.sin(t * 0.3 + index) * 0.5;
    ref.current.rotation.y = t * 0.1;
    ref.current.rotation.x = Math.sin(t * 0.2 + index) * 0.1;
  });

  const size = 0.2 + (skill.level / 100) * 0.4;

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[size, 8, 8]} />
        <meshStandardMaterial
          color={skillColors[skill.cat as keyof typeof skillColors]}
          emissive={skillColors[skill.cat as keyof typeof skillColors]}
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[size * 1.3, 16, 16]} />
        <meshBasicMaterial
          color={skillColors[skill.cat as keyof typeof skillColors]}
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  );
}

function CoreSphere() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.1;
    ref.current.rotation.y = t * 0.15;
    ref.current.scale.setScalar(1 + Math.sin(t * 0.5) * 0.03);
  });

  return (
      <mesh ref={ref}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#4c1d95"
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.9}
          distort={0.2}
          speed={1}
        />
      </mesh>
  );
}

function ConnectionLines() {
  const ref = useRef<THREE.LineSegments>(null);

  const positions = useMemo(() => {
    const pairs: number[] = [];
    const count = 10;
    const points: { x: number; z: number; y: number }[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      points.push({
        x: Math.cos(angle) * 3.2,
        z: Math.sin(angle) * 3.2,
        y: Math.sin(i * 0.5) * 0.5,
      });
    }
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (Math.random() < 0.15) {
          pairs.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z);
        }
      }
    }
    return new Float32Array(pairs);
  }, []);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.03;
  });

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#a78bfa" transparent opacity={0.08} />
    </lineSegments>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#a78bfa" />
      <pointLight position={[-5, -3, 2]} intensity={1.5} color="#22d3ee" />
      <CoreSphere />
      <ConnectionLines />
      {skillsData.map((skill, i) => (
        <SkillOrb key={skill.name} skill={skill} index={i} total={skillsData.length} />
      ))}
      <Environment preset="night" />
    </>
  );
}

export function SkillsScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2, 6], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  );
}
