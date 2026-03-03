import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Earth() {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
    if (glowRef.current) {
      glowRef.current.rotation.y += 0.002;
    }
  });

  const earthMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        
        float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
        }
        
        float noise(vec2 st) {
          vec2 i = floor(st);
          vec2 f = fract(st);
          float a = random(i);
          float b = random(i + vec2(1.0, 0.0));
          float c = random(i + vec2(0.0, 1.0));
          float d = random(i + vec2(1.0, 1.0));
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
        }
        
        void main() {
          vec3 oceanColor = vec3(0.05, 0.2, 0.35);
          vec3 landColor = vec3(0.15, 0.45, 0.3);
          vec3 iceColor = vec3(0.85, 0.92, 0.95);
          vec3 desertColor = vec3(0.6, 0.5, 0.3);
          
          float n = noise(vUv * 8.0);
          float n2 = noise(vUv * 16.0 + 100.0);
          float landMask = smoothstep(0.4, 0.6, n);
          
          float latitude = abs(vPosition.y / 2.0);
          float iceMask = smoothstep(0.7, 0.9, latitude);
          float desertMask = smoothstep(0.1, 0.3, 1.0 - latitude) * step(0.5, n2);
          
          vec3 color = mix(oceanColor, landColor, landMask);
          color = mix(color, desertColor, landMask * desertMask * 0.5);
          color = mix(color, iceColor, iceMask);
          
          float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 2.0);
          vec3 atmosphereColor = vec3(0.3, 0.7, 1.0);
          color = mix(color, atmosphereColor, fresnel * 0.4);
          
          float lighting = dot(vNormal, normalize(vec3(1.0, 0.5, 1.0))) * 0.5 + 0.5;
          color *= 0.6 + lighting * 0.6;
          
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });
  }, []);

  return (
    <group>
      {/* Main Earth */}
      <mesh ref={meshRef} material={earthMaterial}>
        <sphereGeometry args={[2, 64, 64]} />
      </mesh>

      {/* Atmosphere glow */}
      <mesh ref={glowRef} scale={1.15}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial
          color="#22c55e"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Outer glow ring */}
      <mesh scale={1.25}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial
          color="#10b981"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

function DataPoints() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  const points = useMemo(() => {
    const pts: { position: [number, number, number]; scale: number }[] = [];
    for (let i = 0; i < 30; i++) {
      const phi = Math.acos(-1 + (2 * i) / 30);
      const theta = Math.sqrt(30 * Math.PI) * phi;
      const x = 2.3 * Math.cos(theta) * Math.sin(phi);
      const y = 2.3 * Math.sin(theta) * Math.sin(phi);
      const z = 2.3 * Math.cos(phi);
      pts.push({ position: [x, y, z], scale: 0.03 + Math.random() * 0.04 });
    }
    return pts;
  }, []);

  return (
    <group ref={groupRef}>
      {points.map((point, i) => (
        <mesh key={i} position={point.position}>
          <sphereGeometry args={[point.scale, 8, 8]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? "#ef4444" : i % 3 === 1 ? "#f59e0b" : "#22c55e"}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

function Particles() {
  const particlesRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3 + Math.random() * 2;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.0005;
      particlesRef.current.rotation.x += 0.0002;
    }
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(particles, 3));
    return geo;
  }, [particles]);

  return (
    <points ref={particlesRef} geometry={geometry}>
      <pointsMaterial
        size={0.02}
        color="#22c55e"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function Earth3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Earth />
        <DataPoints />
        <Particles />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.3}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>
    </div>
  );
}
