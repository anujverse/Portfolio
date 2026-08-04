import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Box, Sphere, TorusKnot } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function FloatingGeometries() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.05;
    groupRef.current.position.y = Math.sin(t * 0.15) * 0.3;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.2} floatIntensity={0.8} position={[-2.5, 1, 0]}>
        <Box args={[0.6, 0.6, 0.6]}>
          <meshStandardMaterial color="#a78bfa" emissive="#5b21b6" emissiveIntensity={0.4} metalness={0.8} roughness={0.2} />
        </Box>
      </Float>
      <Float speed={1.5} floatIntensity={1} position={[2.5, -0.5, -0.5]}>
        <TorusKnot args={[0.4, 0.12, 24, 8]}>
          <meshStandardMaterial color="#22d3ee" emissive="#0e7490" emissiveIntensity={0.4} metalness={0.9} roughness={0.15} />
        </TorusKnot>
      </Float>
      <Float speed={1.8} floatIntensity={1.2} position={[1.8, 1.8, -0.8]}>
        <mesh>
          <icosahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color="#f472b6" emissive="#9d174d" emissiveIntensity={0.4} metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>
      <Float speed={0.8} floatIntensity={0.5} position={[0, -2, -1.5]}>
        <mesh rotation={[0.4, 0.8, 0]}>
          <dodecahedronGeometry args={[0.5, 0]} />
          <MeshDistortMaterial color="#7c3aed" emissive="#4c1d95" emissiveIntensity={0.3} roughness={0.15} metalness={0.8} distort={0.2} speed={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitalRing() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * 0.2;
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 2.5, 0, 0]}>
      <ringGeometry args={[2.8, 2.85, 128]} />
      <meshBasicMaterial color="#a78bfa" transparent opacity={0.2} side={THREE.DoubleSide} />
    </mesh>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#a78bfa" />
      <pointLight position={[-5, -3, 2]} intensity={1.5} color="#22d3ee" />
      <pointLight position={[0, -3, -2]} intensity={1} color="#34d399" />
      <FloatingGeometries />
      <OrbitalRing />
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <ringGeometry args={[1.5, 3.5, 128]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.05} side={THREE.DoubleSide} />
      </mesh>
      <Environment preset="night" />
    </>
  );
}

export function ProjectsScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.5, 5], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  );
}
