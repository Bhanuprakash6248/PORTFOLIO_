'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

function Orb() {
  const mesh = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.18;
    mesh.current.rotation.x += delta * 0.05;
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.15, 1]} />
      <meshBasicMaterial color="#5ED6C4" wireframe />
    </mesh>
  );
}

export function HeroOrb() {
  const reduced = usePrefersReducedMotion();
  const [failed, setFailed] = useState(false);
  if (reduced || failed) return null;

  return (
    <div className="pointer-events-none absolute -right-6 top-16 hidden h-56 w-56 opacity-50 md:block" aria-hidden>
      <Canvas
        dpr={1}
        camera={{ position: [0, 0, 3.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault();
            setFailed(true);
          });
        }}
      >
        <Orb />
      </Canvas>
    </div>
  );
}
