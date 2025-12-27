import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Trail } from "@react-three/drei";
import * as THREE from "three";

// Circuit node component
const CircuitNode = ({ position, color, size = 0.08 }: { position: [number, number, number]; color: string; size?: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(hovered ? 1.5 : 1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.2);
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={hovered ? 2 : 1}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
};

// Glowing line between nodes
const CircuitLine = ({ start, end, color }: { start: [number, number, number]; end: [number, number, number]; color: string }) => {
  const points = useMemo(() => {
    return [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  }, [start, end]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    return geo;
  }, [points]);

  return (
    <primitive object={new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.5 }))} />
  );
};

// Floating data particle
const DataParticle = ({ path, color, speed = 1 }: { path: [number, number, number][]; color: string; speed?: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const progress = useRef(0);

  useFrame((state, delta) => {
    if (meshRef.current && path.length >= 2) {
      progress.current = (progress.current + delta * speed * 0.5) % 1;
      
      const index = Math.floor(progress.current * (path.length - 1));
      const nextIndex = Math.min(index + 1, path.length - 1);
      const localProgress = (progress.current * (path.length - 1)) % 1;
      
      const currentPos = new THREE.Vector3(...path[index]);
      const nextPos = new THREE.Vector3(...path[nextIndex]);
      
      meshRef.current.position.lerpVectors(currentPos, nextPos, localProgress);
    }
  });

  return (
    <Trail
      width={0.5}
      length={6}
      color={color}
      attenuation={(t) => t * t}
    >
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={3}
        />
      </mesh>
    </Trail>
  );
};

// Mouse-following light
const MouseLight = () => {
  const lightRef = useRef<THREE.PointLight>(null);
  const { mouse, viewport } = useThree();
  
  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.x = (mouse.x * viewport.width) / 2;
      lightRef.current.position.y = (mouse.y * viewport.height) / 2;
    }
  });

  return (
    <pointLight
      ref={lightRef}
      color="#00f5ff"
      intensity={2}
      distance={5}
      position={[0, 0, 2]}
    />
  );
};

// Main circuit board scene
const CircuitScene = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();
  
  // Create circuit grid
  const nodes = useMemo(() => {
    const n: { pos: [number, number, number]; color: string }[] = [];
    const gridSize = 5;
    const spacing = 0.8;
    
    for (let x = -gridSize; x <= gridSize; x += 2) {
      for (let y = -gridSize; y <= gridSize; y += 2) {
        if (Math.random() > 0.3) {
          const color = Math.random() > 0.5 ? "#00f5ff" : "#a855f7";
          n.push({ pos: [x * spacing, y * spacing, 0], color });
        }
      }
    }
    return n;
  }, []);

  // Create connections between nearby nodes
  const connections = useMemo(() => {
    const conns: { start: [number, number, number]; end: [number, number, number]; color: string }[] = [];
    
    nodes.forEach((node, i) => {
      nodes.forEach((other, j) => {
        if (i < j) {
          const dist = Math.sqrt(
            Math.pow(node.pos[0] - other.pos[0], 2) +
            Math.pow(node.pos[1] - other.pos[1], 2)
          );
          if (dist < 2 && Math.random() > 0.5) {
            conns.push({
              start: node.pos,
              end: other.pos,
              color: node.color,
            });
          }
        }
      });
    });
    
    return conns;
  }, [nodes]);

  // Data flow paths
  const dataPaths = useMemo(() => {
    const paths: { path: [number, number, number][]; color: string; speed: number }[] = [];
    
    // Create random paths through nodes
    for (let i = 0; i < 8; i++) {
      const path: [number, number, number][] = [];
      const shuffled = [...nodes].sort(() => Math.random() - 0.5);
      const pathLength = 3 + Math.floor(Math.random() * 4);
      
      for (let j = 0; j < pathLength && j < shuffled.length; j++) {
        path.push(shuffled[j].pos);
      }
      
      if (path.length >= 2) {
        paths.push({
          path,
          color: Math.random() > 0.5 ? "#00f5ff" : "#a855f7",
          speed: 0.5 + Math.random() * 1.5,
        });
      }
    }
    
    return paths;
  }, [nodes]);

  // Mouse interaction - tilt the entire board
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.3,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouse.y * 0.2,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* Circuit base plane */}
      <mesh position={[0, 0, -0.1]} rotation={[0, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial
          color="#0a0a1a"
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Grid lines */}
      {Array.from({ length: 13 }).map((_, i) => (
        <group key={`grid-${i}`}>
          <line>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([-5, -5 + i * 0.833, 0, 5, -5 + i * 0.833, 0])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#1a3a4a" transparent opacity={0.3} />
          </line>
          <line>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([-5 + i * 0.833, -5, 0, -5 + i * 0.833, 5, 0])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#1a3a4a" transparent opacity={0.3} />
          </line>
        </group>
      ))}

      {/* Circuit connections */}
      {connections.map((conn, i) => (
        <CircuitLine key={`line-${i}`} {...conn} />
      ))}

      {/* Circuit nodes */}
      {nodes.map((node, i) => (
        <Float key={`node-${i}`} speed={2} rotationIntensity={0} floatIntensity={0.2}>
          <CircuitNode position={node.pos} color={node.color} />
        </Float>
      ))}

      {/* Data particles flowing through the circuit */}
      {dataPaths.map((data, i) => (
        <DataParticle key={`data-${i}`} {...data} />
      ))}

      {/* Mouse-following light */}
      <MouseLight />
    </group>
  );
};

const CircuitBoard3D = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#00f5ff" />
        <pointLight position={[-10, -10, 5]} intensity={0.3} color="#a855f7" />
        <CircuitScene />
      </Canvas>
    </div>
  );
};

export default CircuitBoard3D;
