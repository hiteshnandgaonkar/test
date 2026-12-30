'use client';
import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Stars } from '@react-three/drei';
import * as THREE from 'three';

const HOTSPOTS = [
  { pos: [0, 0, 0] as [number, number, number], title: 'Galactic Core', body: 'A dense bulge of old stars orbiting a supermassive black hole — Sagittarius A* in our own Milky Way (~4.3 million solar masses).' },
  { pos: [5, 0.2, 3] as [number, number, number], title: 'Spiral Arm', body: 'Density waves compress gas, triggering bursts of star formation. Young blue stars trace the arms.' },
  { pos: [-6, 0, -2] as [number, number, number], title: 'Star-Forming Region', body: 'Giant molecular clouds collapse under gravity to ignite new generations of stars and planetary systems.' },
  { pos: [3, 0.5, -6] as [number, number, number], title: 'Halo & Dark Matter', body: 'A sparse spherical halo of old stars and dark matter extends far beyond the visible disk, governing rotation.' },
];

function GalaxyPoints() {
  const ref = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => {
    const count = 18000;
    const radius = 9;
    const arms = 4;
    const spin = 1.1;
    const randomness = 0.35;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const inner = new THREE.Color('#ffd76a');
    const outer = new THREE.Color('#2d6cff');
    const c = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 0.6) * radius;
      const branch = ((i % arms) / arms) * Math.PI * 2;
      const spinAngle = r * spin;
      const rx = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * randomness * r;
      const ry = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * randomness * r * 0.5;
      const rz = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * randomness * r;
      const angle = branch + spinAngle;

      positions[i * 3] = Math.cos(angle) * r + rx;
      positions[i * 3 + 1] = ry;
      positions[i * 3 + 2] = Math.sin(angle) * r + rz;

      c.copy(inner).lerp(outer, r / radius);
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors sizeAttenuation transparent opacity={0.9}
        depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      const s = 1 + Math.sin(clock.elapsedTime * 2) * 0.06;
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshBasicMaterial color="#ffe6b0" />
    </mesh>
  );
}

function Hotspot({ data }: { data: (typeof HOTSPOTS)[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <group position={data.pos}>
      <mesh onClick={(e) => { e.stopPropagation(); setOpen(!open); }}>
        <sphereGeometry args={[0.28, 16, 16]} />
        <meshBasicMaterial color="#37f4e4" transparent opacity={0.85} />
      </mesh>
      <pointLight color="#37f4e4" intensity={2} distance={4} />
      {open && (
        <Html distanceFactor={12} position={[0, 0.6, 0]} center>
          <div className="glass rounded-xl p-4 w-64 border-cyan/40 text-stellar">
            <h4 className="font-display text-sm text-cyan mb-1.5">{data.title}</h4>
            <p className="text-[.8rem] text-stellar/75">{data.body}</p>
          </div>
        </Html>
      )}
    </group>
  );
}

export default function GalaxyScene() {
  return (
    <div className="w-full h-[560px] rounded-2xl overflow-hidden border border-white/15 bg-black/40">
      <Canvas camera={{ position: [0, 6, 14], fov: 55 }} dpr={[1, 2]}>
        <color attach="background" args={['#030109']} />
        <ambientLight intensity={0.4} />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <GalaxyPoints />
        <Core />
        {HOTSPOTS.map((h) => <Hotspot key={h.title} data={h} />)}
        <OrbitControls enablePan={false} minDistance={5} maxDistance={30} />
      </Canvas>
    </div>
  );
}
