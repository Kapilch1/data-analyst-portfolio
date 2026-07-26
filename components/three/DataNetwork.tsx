"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function DataNetwork({ count = 24 }: { count?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 3 - 2
      ),
      speed: 0.2 + Math.random() * 0.4,
      offset: Math.random() * Math.PI * 2,
    }));
  }, [count]);

  const connections = useMemo(() => {
    const lines: [THREE.Vector3, THREE.Vector3][] = [];

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].position.distanceTo(nodes[j].position) < 2.2) {
          lines.push([nodes[i].position, nodes[j].position]);
        }
      }
    }

    return lines;
  }, [nodes]);

  useFrame((state) => {
    if (!groupRef.current) return;

    groupRef.current.children.forEach((child, i) => {
      const node = nodes[i];

      if (node) {
        child.position.y =
          node.position.y +
          Math.sin(state.clock.elapsedTime * node.speed + node.offset) * 0.15;
      }
    });
  });

  return (
    <group>
      <group ref={groupRef}>
        {nodes.map((n, i) => (
          <mesh key={i} position={n.position}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial color="#A855F7" />
          </mesh>
        ))}
      </group>

      {connections.map(([a, b], i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array([
                  a.x,
                  a.y,
                  a.z,
                  b.x,
                  b.y,
                  b.z,
                ]),
                3,
              ]}
            />
          </bufferGeometry>

          <lineBasicMaterial
            color="#4F8CFF"
            transparent
            opacity={0.15}
          />
        </line>
      ))}
    </group>
  );
}