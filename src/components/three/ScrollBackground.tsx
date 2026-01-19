import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ScrollBackgroundProps {
  scrollProgress: number;
}

const ScrollBackground = ({ scrollProgress }: ScrollBackgroundProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const waveMeshRef = useRef<THREE.Mesh>(null);

  // Create flowing particles
  const particles = useMemo(() => {
    const count = 500;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 10;

      const color = new THREE.Color();
      const hue = 0.5 + Math.random() * 0.15; // Cyan to purple range
      color.setHSL(hue, 1, 0.5 + Math.random() * 0.2);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = Math.random() * 2 + 0.5;
    }

    return { positions, colors, sizes };
  }, []);

  // Create wave geometry
  const waveGeometry = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(60, 60, 64, 64);
    return geometry;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Scroll-based group movement
    if (groupRef.current) {
      groupRef.current.position.y = scrollProgress * 50;
      groupRef.current.rotation.y = scrollProgress * 0.5;
    }

    // Animate particles
    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.02;
      particlesRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;

      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(time + positions[i] * 0.1) * 0.01;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Animate wave mesh
    if (waveMeshRef.current) {
      const positions = waveMeshRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const y = positions[i + 1];
        positions[i + 2] = 
          Math.sin(x * 0.3 + time * 0.5) * 2 +
          Math.cos(y * 0.2 + time * 0.3) * 2 +
          Math.sin((x + y) * 0.1 + time * 0.2) * 1.5;
      }
      waveMeshRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Floating particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.positions.length / 3}
            array={particles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={particles.colors.length / 3}
            array={particles.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          vertexColors
          transparent
          opacity={0.6}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Wave mesh */}
      <mesh 
        ref={waveMeshRef} 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -15, -20]}
      >
        <primitive object={waveGeometry} attach="geometry" />
        <meshBasicMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Glowing orbs */}
      {[...Array(8)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI * 0.25) * 15,
            Math.sin(i * 0.8) * 20 - scrollProgress * 30,
            -10 - Math.random() * 10,
          ]}
        >
          <sphereGeometry args={[0.5 + Math.random() * 0.5, 16, 16]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#00f0ff' : '#8b5cf6'}
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}

      {/* Grid lines */}
      <gridHelper
        args={[100, 50, '#00f0ff', '#1a1a2e']}
        position={[0, -20, 0]}
        rotation={[0, 0, 0]}
      />
    </group>
  );
};

export default ScrollBackground;
