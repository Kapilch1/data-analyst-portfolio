"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function latLongToVector3(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const NODES = [
  { lat: 40.7, lon: -74 },
  { lat: 51.5, lon: -0.1 },
  { lat: 35.7, lon: 139.7 },
  { lat: -33.9, lon: 151.2 },
  { lat: 28.6, lon: 77.2 },
  { lat: -23.5, lon: -46.6 },
];

export default function Globe() {
  const groupRef = useRef<THREE.Group>(null);
  const radius = 1.6;

  const nodePositions = useMemo(
    () => NODES.map((n) => latLongToVector3(n.lat, n.lon, radius)),
    []
  );

  const arcs = useMemo(() => {
    const curves: THREE.Vector3[][] = [];

    for (let i = 0; i < nodePositions.length; i++) {
      const start = nodePositions[i];
      const end = nodePositions[(i + 2) % nodePositions.length];

      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(radius * 1.35);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      curves.push(curve.getPoints(32));
    }

    return curves;
  }, [nodePositions]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[radius, 4]} />
        <meshBasicMaterial
          color="#4F8CFF"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[radius * 0.985, 32, 32]} />
        <meshBasicMaterial
          color="#05060A"
          transparent
          opacity={0.6}
        />
      </mesh>

      {nodePositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color="#22D3EE" />
        </mesh>
      ))}

      {arcs.map((points, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array(
                  points.flatMap((p) => [p.x, p.y, p.z])
                ),
                3,
              ]}
            />
          </bufferGeometry>

          <lineBasicMaterial
            color="#A855F7"
            transparent
            opacity={0.55}
          />
        </line>
      ))}
    </group>
  );
}