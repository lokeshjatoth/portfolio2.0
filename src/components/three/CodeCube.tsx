import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Box, Edges } from '@react-three/drei';
import * as THREE from 'three';
import { useMousePosition } from '@/hooks/useMousePosition';

interface CubeFaceProps {
  position: [number, number, number];
  rotation: [number, number, number];
  text: string;
  color: string;
}

function CubeFace({ position, rotation, text, color }: CubeFaceProps) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <planeGeometry args={[1.8, 1.8]} />
        <meshBasicMaterial color="#0a0a0f" transparent opacity={0.9} />
      </mesh>
      <Edges
        geometry={new THREE.PlaneGeometry(1.8, 1.8)}
        color={color}
        lineWidth={2}
      />
      <Text
        position={[0, 0, 0.01]}
        fontSize={0.25}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {text}
      </Text>
    </group>
  );
}

function AnimatedCube() {
  const groupRef = useRef<THREE.Group>(null);
  const { normalizedX, normalizedY } = useMousePosition();
  
  // Continuous rotation
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
      groupRef.current.rotation.x += delta * 0.1;
    }
  });

  // Mouse parallax effect
  useFrame(() => {
    if (groupRef.current) {
      const targetRotationX = normalizedY * 0.3;
      const targetRotationY = normalizedX * 0.3;
      
      groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x * 0.1) * 0.05;
      groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y * 0.1) * 0.05;
    }
  });

  const faces = useMemo(() => [
    { pos: [0, 0, 1] as [number, number, number], rot: [0, 0, 0] as [number, number, number], text: '</>', color: '#6804ab' },
    { pos: [0, 0, -1] as [number, number, number], rot: [0, Math.PI, 0] as [number, number, number], text: '{}', color: '#00d4ff' },
    { pos: [1, 0, 0] as [number, number, number], rot: [0, Math.PI / 2, 0] as [number, number, number], text: '[]', color: '#4a90d9' },
    { pos: [-1, 0, 0] as [number, number, number], rot: [0, -Math.PI / 2, 0] as [number, number, number], text: '()', color: '#9d4edd' },
    { pos: [0, 1, 0] as [number, number, number], rot: [-Math.PI / 2, 0, 0] as [number, number, number], text: 'JS', color: '#f7df1e' },
    { pos: [0, -1, 0] as [number, number, number], rot: [Math.PI / 2, 0, 0] as [number, number, number], text: 'TS', color: '#3178c6' },
  ], []);

  return (
    <group ref={groupRef}>
      {/* Main cube wireframe */}
      <Box args={[2, 2, 2]}>
        <meshBasicMaterial transparent opacity={0} />
        <Edges color="#6804ab" lineWidth={2} />
      </Box>
      
      {/* Cube faces with code symbols */}
      {faces.map((face, index) => (
        <CubeFace
          key={index}
          position={face.pos}
          rotation={face.rot}
          text={face.text}
          color={face.color}
        />
      ))}
      
      {/* Inner glow effect */}
      <pointLight position={[0, 0, 0]} color="#6804ab" intensity={2} distance={5} />
      <pointLight position={[2, 2, 2]} color="#00d4ff" intensity={1} distance={4} />
      <pointLight position={[-2, -2, -2]} color="#4a90d9" intensity={1} distance={4} />
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <AnimatedCube />
    </>
  );
}

export function CodeCube() {
  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[500px]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
