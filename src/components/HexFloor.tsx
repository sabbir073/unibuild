"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function HexGrid() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Exact parameters from original HTML
  const radius = 0.6;
  const cols = 40;
  const rows = 40;
  const count = cols * rows;
  const spacingX = radius * 1.732; // sqrt(3)
  const spacingZ = radius * 1.5;

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i;
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.05,
      bevelThickness: 0.05,
    });
    geo.rotateX(Math.PI / 2);
    return geo;
  }, []);

  // Exact material from original HTML
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.2,
        roughness: 0.2,
        clearcoat: 0.8,
        clearcoatRoughness: 0.1,
        reflectivity: 1,
      }),
    []
  );

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    document.addEventListener("mousemove", onMouseMove);
    return () => document.removeEventListener("mousemove", onMouseMove);
  }, []);

  useFrame(({ clock, camera }) => {
    const time = clock.getElapsedTime();
    if (!meshRef.current) return;

    // Smooth mouse follow (exact from HTML)
    mouseRef.current.targetX += (mouseRef.current.x - mouseRef.current.targetX) * 0.05;
    mouseRef.current.targetY += (mouseRef.current.y - mouseRef.current.targetY) * 0.05;

    let i = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        // Hexagonal offset for odd/even rows (exact from HTML)
        const xPos = (x - cols / 2) * spacingX + ((z % 2) * spacingX) / 2;
        const zPos = (z - rows / 2) * spacingZ;

        dummy.position.set(xPos, 0, zPos);

        // Wave logic (exact from HTML)
        const wave1 = Math.sin(x * 0.2 + z * 0.1 + time * 0.5) * 1.5;
        const distFromCenter = Math.sqrt(xPos * xPos + zPos * zPos);
        const wave2 = Math.cos(distFromCenter * 0.3 - time) * 0.5;

        dummy.position.y = wave1 + wave2;

        // Rotation (exact from HTML)
        dummy.rotation.x = Math.sin(time + z) * 0.1;
        dummy.rotation.z = Math.cos(time + x) * 0.1;

        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        i++;
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true;

    // Camera movement (exact from HTML)
    camera.position.x = Math.sin(time * 0.1) * 2 + mouseRef.current.targetX * 2;
    camera.position.y = 12 + Math.cos(time * 0.15) * 2 + mouseRef.current.targetY * 2;
    camera.lookAt(0, -2, -5);
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, count]} castShadow receiveShadow />
  );
}

export default function HexFloor() {
  return (
    <Canvas
      shadows={{ type: THREE.PCFSoftShadowMap }}
      camera={{ position: [0, 8, 15], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
    >
      {/* Fog (exact from HTML: 0xF9F9F9, 10, 50) */}
      <fog attach="fog" args={["#F9F9F9", 10, 50]} />

      {/* Lighting (exact from HTML) */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <spotLight
        position={[-10, 10, 0]}
        intensity={2}
        color="#C08453"
        distance={50}
        penumbra={0.5}
      />

      <HexGrid />
    </Canvas>
  );
}
