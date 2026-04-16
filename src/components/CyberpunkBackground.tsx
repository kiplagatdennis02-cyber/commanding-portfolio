import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const count = 120;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 15,
        ] as [number, number, number],
        speed: 0.002 + Math.random() * 0.008,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        scale: 0.03 + Math.random() * 0.08,
        type: Math.floor(Math.random() * 3), // 0=cube, 1=octahedron, 2=tetra
        phase: Math.random() * Math.PI * 2,
      });
    }
    return temp;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    particles.forEach((p, i) => {
      dummy.position.set(
        p.position[0] + Math.sin(t * p.speed * 50 + p.phase) * 0.5,
        p.position[1] + Math.cos(t * p.speed * 30 + p.phase) * 0.3,
        p.position[2]
      );
      dummy.rotation.x = t * p.rotSpeed * 3;
      dummy.rotation.y = t * p.rotSpeed * 2;
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="hsl(160, 100%, 50%)" transparent opacity={0.15} wireframe />
    </instancedMesh>
  );
}

function FloatingRings() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.z = t * 0.05;
    group.current.children.forEach((child, i) => {
      child.rotation.x = t * 0.1 * (i % 2 === 0 ? 1 : -1);
      child.rotation.y = t * 0.08 * (i % 3 === 0 ? 1 : -1);
    });
  });

  return (
    <group ref={group}>
      {[3, 5, 7].map((size, i) => (
        <mesh key={i} position={[i * 2 - 2, i - 1, -5]}>
          <torusGeometry args={[size * 0.4, 0.02, 8, 40]} />
          <meshBasicMaterial
            color={i === 0 ? "hsl(160, 100%, 50%)" : i === 1 ? "hsl(270, 80%, 65%)" : "hsl(200, 100%, 60%)"}
            transparent
            opacity={0.12}
          />
        </mesh>
      ))}
    </group>
  );
}

export function CyberpunkBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Particles />
        <FloatingRings />
      </Canvas>
    </div>
  );
}
