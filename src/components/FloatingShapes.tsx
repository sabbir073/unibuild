"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Seeded random to avoid hydration issues
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Shapes() {
  const groupRef = useRef<THREE.Group>(null);
  const rand = seeded(42);

  const geometries = useMemo(
    () => [
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.TetrahedronGeometry(0.8),
      new THREE.OctahedronGeometry(0.7),
    ],
    []
  );

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: 0xc08453,
        wireframe: true,
        transparent: true,
        opacity: 0.15,
      }),
    []
  );

  const meshData = useMemo(() => {
    const r = seeded(42);
    return Array.from({ length: 15 }, (_, i) => ({
      geoIndex: Math.floor(i % 3),
      position: [
        (r() - 0.5) * 15,
        (r() - 0.5) * 10,
        (r() - 0.5) * 5,
      ] as [number, number, number],
      rotation: [r() * Math.PI, r() * Math.PI, 0] as [number, number, number],
      rotSpeedX: (r() - 0.5) * 0.01,
      rotSpeedY: (r() - 0.5) * 0.01,
      floatSpeed: r() * 0.005 + 0.002,
      floatOffset: r() * Math.PI * 2,
    }));
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;
    const time = Date.now() * 0.001;

    groupRef.current.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh;
      const data = meshData[i];
      mesh.rotation.x += data.rotSpeedX;
      mesh.rotation.y += data.rotSpeedY;
      mesh.position.y += Math.sin(time + data.floatOffset) * data.floatSpeed;
    });

    // Gentle overall rotation
    groupRef.current.rotation.y += 0.001;
  });

  return (
    <group ref={groupRef}>
      {meshData.map((data, i) => (
        <mesh
          key={i}
          geometry={geometries[data.geoIndex]}
          material={material}
          position={data.position}
          rotation={data.rotation}
        />
      ))}
    </group>
  );
}

export default function FloatingShapes() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <Shapes />
    </Canvas>
  );
}
