import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial, TorusKnot, Sparkles, Environment } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function Particles({ count = 200 }) {
  const ref = useRef<THREE.Points>(null);
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#a78bfa"),
      new THREE.Color("#22d3ee"),
      new THREE.Color("#34d399"),
    ];
    for (let i = 0; i < count; i++) {
      const r = 2 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[i % 3];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.04;
    ref.current.rotation.x += dt * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    if (!innerRef.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.15;
    ref.current.rotation.y = t * 0.25;
    innerRef.current.rotation.x = -t * 0.2;
    innerRef.current.rotation.y = -t * 0.3;
    const scale = 1 + Math.sin(t * 0.8) * 0.03;
    ref.current.scale.setScalar(scale);
  });

  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.2}>
      <group>
        <mesh ref={ref}>
          <icosahedronGeometry args={[1.35, 2]} />
          <MeshDistortMaterial
            color="#7c3aed"
            emissive="#4c1d95"
            emissiveIntensity={0.5}
            roughness={0.1}
            metalness={0.8}
            distort={0.4}
            speed={1.5}
          />
        </mesh>
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#0e7490"
            emissiveIntensity={0.8}
            metalness={0.9}
            roughness={0.1}
            transparent
            opacity={0.6}
          />
        </mesh>
      </group>
    </Float>
  );
}

function Rings() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) {
      g.current.rotation.z += dt * 0.12;
      g.current.rotation.x += dt * 0.03;
    }
  });
  return (
    <group ref={g}>
      {[1.9, 2.6, 3.3].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.5, i * 0.3, 0]}>
          <torusGeometry args={[r, 0.008, 12, 48]} />
          <meshBasicMaterial
            color={i === 0 ? "#22d3ee" : i === 1 ? "#a78bfa" : i === 2 ? "#34d399" : i === 3 ? "#f472b6" : "#7c3aed"}
            transparent
            opacity={0.5 - i * 0.07}
          />
        </mesh>
      ))}
    </group>
  );
}

function Floaters() {
  return (
    <>
      <Float speed={2} floatIntensity={2.5} position={[-3, 1.8, -1.2]}>
        <mesh>
          <boxGeometry args={[0.45, 0.45, 0.45]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0e7490" emissiveIntensity={0.6} metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>
      <Float speed={1.5} floatIntensity={1.8} position={[3.2, -1.5, -0.8]}>
        <TorusKnot args={[0.32, 0.1, 100, 16]}>
          <meshStandardMaterial color="#f472b6" emissive="#9d174d" emissiveIntensity={0.6} metalness={0.9} roughness={0.15} />
        </TorusKnot>
      </Float>
      <Float speed={1.8} floatIntensity={2} position={[2.5, 2, -1.5]}>
        <Icosahedron args={[0.38, 0]}>
          <meshStandardMaterial color="#34d399" emissive="#065f46" emissiveIntensity={0.5} metalness={0.7} roughness={0.2} wireframe />
        </Icosahedron>
      </Float>
      <Float speed={1.3} floatIntensity={1.2} position={[-2.8, -1.8, -1]}>
        <mesh rotation={[0.4, 0.8, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.06, 6]} />
          <meshStandardMaterial color="#a78bfa" emissive="#5b21b6" emissiveIntensity={0.6} metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>
      <Float speed={2.2} floatIntensity={1.5} position={[0.5, -2.5, -0.5]}>
        <mesh>
          <dodecahedronGeometry args={[0.35, 0]} />
          <MeshDistortMaterial color="#7c3aed" emissive="#4c1d95" emissiveIntensity={0.5} roughness={0.15} metalness={0.8} distort={0.3} speed={1} />
        </mesh>
      </Float>
    </>
  );
}

function GlowSphere() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.x = Math.sin(t * 0.2) * 3;
    ref.current.position.y = Math.cos(t * 0.15) * 2;
    ref.current.position.z = -2 + Math.sin(t * 0.1) * 1;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color="#22d3ee" />
    </mesh>
  );
}

function CameraRig() {
  useFrame(({ camera, mouse }) => {
    camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.04;
    camera.position.y += (mouse.y * 0.8 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <color attach="background" args={["#00000000"]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={2.5} color="#a78bfa" />
      <pointLight position={[-5, -3, 2]} intensity={2} color="#22d3ee" />
      <pointLight position={[0, -4, -3]} intensity={1.2} color="#34d399" />
      <Suspense fallback={null}>
        <Core />
        <Rings />
        <Floaters />
        <Particles />
        <GlowSphere />
        <Sparkles count={15} scale={[8, 5, 5]} size={2} speed={0.4} color="#a78bfa" />
        <Environment preset="night" />
      </Suspense>
      <CameraRig />
    </Canvas>
  );
}
