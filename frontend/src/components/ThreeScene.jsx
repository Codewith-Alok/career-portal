import React, { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber'
import { 
  Mesh, 
  Points, 
  SphereGeometry, 
  MeshStandardMaterial,
  Color,
  Vector3,
  AdditiveBlending
} from 'three'
import { 
  OrbitControls, 
  Stars, 
  Float, 
  Text3D,
  Center,
  Sparkles,
  Trail,
  MeshDistortMaterial,
  MeshWobbleMaterial
} from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'

// Spinning Box with enhanced effects
function SpinningBox({ color = "#7c3aed", speed = 1, scale = 1 }){
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  
  useFrame((state, delta) => {
    if(ref.current){
      // Smooth rotation
      ref.current.rotation.x += 0.6 * delta * speed
      ref.current.rotation.y += 0.4 * delta * speed
      
      // Hover effect - scale up when hovered
      if (hovered) {
        ref.current.scale.x += (1.2 * scale - ref.current.scale.x) * 0.1
        ref.current.scale.y += (1.2 * scale - ref.current.scale.y) * 0.1
        ref.current.scale.z += (1.2 * scale - ref.current.scale.z) * 0.1
      } else {
        ref.current.scale.x += (scale - ref.current.scale.x) * 0.1
        ref.current.scale.y += (scale - ref.current.scale.y) * 0.1
        ref.current.scale.z += (scale - ref.current.scale.z) * 0.1
      }
      
      // Click effect - extra glow
      if (clicked) {
        ref.current.material.emissive.setHex(0x7c3aed)
        ref.current.material.emissiveIntensity += (1 - ref.current.material.emissiveIntensity) * 0.1
      } else {
        ref.current.material.emissiveIntensity += (0 - ref.current.material.emissiveIntensity) * 0.1
      }
    }
  })
  
  return (
    <mesh 
      ref={ref} 
      position={[0,0,0]}
      onClick={() => setClicked(!clicked)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial 
        color={color}
        metalness={0.6}
        roughness={0.2}
        opacity={0.95}
        transparent
        emissive={hovered ? color : "#000000"}
        emissiveIntensity={0.5}
      />
    </mesh>
  )
}

// Floating sphere with distortion
function FloatingSphere({ position = [2, 1, -2], color = "#06b6d4" }) {
  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
      position={position}
    >
      <mesh>
        <sphereGeometry args={[0.8, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          distort={0.4}
          speed={2}
          metalness={0.7}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  )
}

// Rotating ring/torus
function RotatingRing({ position = [-2, -1, 2], color = "#f59e0b" }) {
  const ref = useRef()
  
  useFrame((state, delta) => {
    if(ref.current){
      ref.current.rotation.x += 0.2 * delta
      ref.current.rotation.y += 0.3 * delta
      ref.current.rotation.z += 0.1 * delta
    }
  })
  
  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[1, 0.2, 16, 100]} />
      <MeshWobbleMaterial
        color={color}
        factor={0.5}
        speed={2}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

// Floating cubes background
function FloatingCubes({ count = 30 }) {
  const cubes = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20
        ],
        color: new Color().setHSL(Math.random(), 0.8, 0.6),
        scale: Math.random() * 0.2 + 0.1,
        speed: Math.random() * 0.5 + 0.1
      })
    }
    return temp
  }, [count])
  
  return (
    <>
      {cubes.map((cube, i) => (
        <Float key={i} speed={cube.speed} floatIntensity={1}>
          <mesh position={cube.position}>
            <boxGeometry args={[cube.scale, cube.scale, cube.scale]} />
            <meshStandardMaterial color={cube.color} emissive={cube.color} emissiveIntensity={0.2} />
          </mesh>
        </Float>
      ))}
    </>
  )
}

// Particle system
function ParticleField() {
  const points = useRef()
  const particleCount = 1000
  
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    
    for (let i = 0; i < particleCount; i++) {
      // Random positions in a sphere
      const r = 5 + Math.random() * 5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
      
      // Random colors
      colors[i * 3] = Math.random() * 0.5 + 0.5
      colors[i * 3 + 1] = Math.random() * 0.5 + 0.5
      colors[i * 3 + 2] = Math.random() * 0.5 + 0.5
    }
    
    return { positions, colors }
  }, [])
  
  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y += 0.0005
      points.current.rotation.x += 0.0002
    }
  })
  
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        blending={AdditiveBlending}
        transparent
        opacity={0.8}
      />
    </points>
  )
}

// Main Scene
export default function ThreeScene() {
  return (
    <div className="w-full h-full min-h-[500px] bg-gradient-to-br from-slate-900 to-indigo-900 rounded-2xl overflow-hidden">
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
      >
        {/* Enhanced Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <directionalLight position={[-5, 5, -5]} intensity={0.5} color="#7c3aed" />
        <pointLight position={[0, 3, 3]} intensity={1} color="#06b6d4" />
        
        {/* Background Effects */}
        <Stars 
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />
        
        <Sparkles 
          count={200}
          scale={10}
          size={2}
          speed={0.4}
          opacity={0.5}
          color="#7c3aed"
        />
        
        {/* Main Objects */}
        <SpinningBox color="#7c3aed" speed={1.2} scale={1} />
        
        <FloatingSphere position={[2.5, 1.5, -2]} color="#06b6d4" />
        <FloatingSphere position={[-2.5, -1.5, 2]} color="#f59e0b" />
        
        <RotatingRing position={[2, -1, 2]} color="#ec4899" />
        <RotatingRing position={[-2, 1, -2]} color="#10b981" />
        
        {/* Background Elements */}
        <FloatingCubes count={20} />
        <ParticleField />
        
        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={1.5}
          minDistance={3}
          maxDistance={15}
        />
        
        {/* Post Processing Effects */}
        <EffectComposer>
          <Bloom 
            intensity={1.2}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
          />
          <ChromaticAberration 
            offset={[0.002, 0.002]}
          />
        </EffectComposer>
      </Canvas>
    </div>
  )
}

// Optional: Alternative simpler version if you don't want all the effects
export function SimpleThreeScene() {
  return (
    <div className="w-full h-full min-h-[400px] bg-gradient-to-br from-slate-900 to-indigo-900 rounded-2xl overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />
        <pointLight position={[2, 3, 4]} intensity={1} />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <mesh>
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <MeshDistortMaterial
              color="#7c3aed"
              distort={0.3}
              speed={2}
              metalness={0.6}
              roughness={0.2}
              emissive="#7c3aed"
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
        
        <Stars 
          radius={100}
          depth={50}
          count={2000}
          factor={4}
          fade
        />
        
        <OrbitControls 
          enableZoom={true}
          autoRotate={true}
          autoRotateSpeed={2}
        />
      </Canvas>
    </div>
  )
}