import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { useMousePosition } from '@/hooks/useMousePosition';

interface Skill {
  name: string;
  category: string;
}

interface SkillNodeProps {
  position: THREE.Vector3;
  skill: Skill;
  index: number;
  total: number;
}

function SkillNode({ position, skill, index, total }: SkillNodeProps) {
  const meshRef = useRef<THREE.Group>(null);
  const color = useMemo(() => {
    const colors: Record<string, string> = {
      Languages: '#f7df1e',
      Frontend: '#00d4ff',
      Backend: '#68a063',
      Database: '#336791',
      DevOps: '#ff6b6b',
      Tools: '#9d4edd',
    };
    return colors[skill.category] || '#6804ab';
  }, [skill.category]);

  // Individual orbit animation
  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.getElapsedTime();
      const offset = (index / total) * Math.PI * 2;
      meshRef.current.position.x = position.x + Math.sin(time * 0.5 + offset) * 0.2;
      meshRef.current.position.y = position.y + Math.cos(time * 0.3 + offset) * 0.2;
      meshRef.current.lookAt(0, 0, 0);
    }
  });

  return (
    <group ref={meshRef} position={position}>
      {/* Glow sphere behind text */}
      <mesh>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </mesh>
      
      {/* Skill name */}
      <Text
        fontSize={0.15}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
    </group>
  );
}

function SkillOrbit({ skills, radius, speed, axis }: { skills: Skill[]; radius: number; speed: number; axis: 'x' | 'y' | 'z' }) {
  const groupRef = useRef<THREE.Group>(null);
  const { normalizedX, normalizedY } = useMousePosition();

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * speed;
      
      // Mouse interaction
      groupRef.current.rotation.x += (normalizedY * 0.2 - groupRef.current.rotation.x) * 0.02;
      groupRef.current.rotation.z += (normalizedX * 0.2 - groupRef.current.rotation.z) * 0.02;
    }
  });

  const positions = useMemo(() => {
    return skills.map((_, index) => {
      const phi = Math.acos(-1 + (2 * index) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;
      
      return new THREE.Vector3(
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi)
      );
    });
  }, [skills.length, radius]);

  return (
    <group ref={groupRef}>
      {/* Orbit ring */}
      <mesh rotation={axis === 'x' ? [Math.PI / 2, 0, 0] : axis === 'z' ? [0, 0, Math.PI / 2] : [0, 0, 0]}>
        <ringGeometry args={[radius - 0.05, radius + 0.05, 64]} />
        <meshBasicMaterial color="#6804ab" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Skill nodes */}
      {skills.map((skill, index) => (
        <SkillNode
          key={skill.name}
          position={positions[index]}
          skill={skill}
          index={index}
          total={skills.length}
        />
      ))}
    </group>
  );
}

function Scene() {
  const skillsData: Record<string, Skill[]> = {
    Languages: [
      { name: 'JavaScript', category: 'Languages' },
      { name: 'TypeScript', category: 'Languages' },
      { name: 'C++', category: 'Languages' },
      { name: 'Python', category: 'Languages' },
      { name: 'Java', category: 'Languages' },
    ],
    Frontend: [
      { name: 'React', category: 'Frontend' },
      { name: 'Next.js', category: 'Frontend' },
      { name: 'Tailwind', category: 'Frontend' },
      { name: 'Redux', category: 'Frontend' },
    ],
    Backend: [
      { name: 'Node.js', category: 'Backend' },
      { name: 'Express', category: 'Backend' },
      { name: 'Hono', category: 'Backend' },
    ],
    Database: [
      { name: 'PostgreSQL', category: 'Database' },
      { name: 'MongoDB', category: 'Database' },
      { name: 'Redis', category: 'Database' },
      { name: 'Prisma', category: 'Database' },
    ],
    DevOps: [
      { name: 'Docker', category: 'DevOps' },
      { name: 'Kubernetes', category: 'DevOps' },
      { name: 'AWS', category: 'DevOps' },
      { name: 'GitHub Actions', category: 'DevOps' },
    ],
    Tools: [
      { name: 'Git', category: 'Tools' },
      { name: 'GitHub', category: 'Tools' },
      { name: 'Postman', category: 'Tools' },
      { name: 'Figma', category: 'Tools' },
    ],
  };

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 0, 0]} color="#6804ab" intensity={1} />
      
      {/* Central sphere */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#6804ab" transparent opacity={0.3} />
      </mesh>
      
      {/* Skill orbits */}
      <SkillOrbit skills={skillsData.Languages} radius={2} speed={0.2} axis="y" />
      <SkillOrbit skills={skillsData.Frontend} radius={2.8} speed={-0.15} axis="x" />
      <SkillOrbit skills={skillsData.Backend} radius={3.5} speed={0.1} axis="z" />
      <SkillOrbit skills={skillsData.Database} radius={4.2} speed={-0.12} axis="y" />
    </>
  );
}

export function SkillSphere() {
  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[500px]">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
