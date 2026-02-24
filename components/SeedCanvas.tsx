'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

/**
 * SeedCanvas: A fixed, full-screen 3D canvas positioned on the right side.
 * The seed grows into a sapling as the user scrolls through the page.
 *
 * Growth phases (based on scrollY / viewportHeight):
 *  0–1: Seed only (Hero section visible)
 *  1–2: Stem sprouts upward
 *  2–3: Branches appear, leaves start
 *  3–4: More branches, seed pods appear
 *  4–5: Full bloom
 *  5+: Mature tree, flowers/fruit
 */

// Leaf component
function Leaf({ position, rotation, scale, color = '#4CAF50' }: any) {
    return (
        <mesh position={position} rotation={rotation} scale={scale}>
            <sphereGeometry args={[0.15, 8, 8]} />
            <meshStandardMaterial color={color} roughness={0.6} transparent opacity={0.9} />
        </mesh>
    )
}

// Seed Pod that appears on branches
function SeedPod({ position, scale }: any) {
    const ref = useRef<THREE.Mesh>(null)
    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y = state.clock.elapsedTime * 0.5
        }
    })
    return (
        <mesh ref={ref} position={position} scale={scale}>
            <dodecahedronGeometry args={[0.12, 0]} />
            <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.3} roughness={0.3} />
        </mesh>
    )
}

function GrowingTree() {
    const groupRef = useRef<THREE.Group>(null)
    const trunkRef = useRef<THREE.Mesh>(null)

    // Refs for branch groups
    const branchGroup1 = useRef<THREE.Group>(null)
    const branchGroup2 = useRef<THREE.Group>(null)
    const branchGroup3 = useRef<THREE.Group>(null)
    const leafGroup = useRef<THREE.Group>(null)
    const podGroup = useRef<THREE.Group>(null)
    const flowerGroup = useRef<THREE.Group>(null)

    useFrame(() => {
        const vh = window.innerHeight
        const scrollVh = window.scrollY / vh

        // Trunk growth: starts at scrollVh 0.8, full at 2.5
        const trunkProgress = Math.max(0, Math.min((scrollVh - 0.8) / 1.7, 1))
        // Branch phase 1: 2.0 – 3.0
        const branch1Progress = Math.max(0, Math.min((scrollVh - 2.0) / 1.0, 1))
        // Branch phase 2: 2.5 – 3.5
        const branch2Progress = Math.max(0, Math.min((scrollVh - 2.5) / 1.0, 1))
        // Branch phase 3 (full bloom): 3.5 – 4.5
        const branch3Progress = Math.max(0, Math.min((scrollVh - 3.5) / 1.0, 1))
        // Leaves: 3.0 – 4.0
        const leafProgress = Math.max(0, Math.min((scrollVh - 3.0) / 1.0, 1))
        // Seed pods: 2.5 – 3.5
        const podProgress = Math.max(0, Math.min((scrollVh - 2.5) / 1.0, 1))
        // Flowers/finals: 4.5+
        const flowerProgress = Math.max(0, Math.min((scrollVh - 4.5) / 1.0, 1))

        if (groupRef.current) {
            groupRef.current.rotation.y += 0.002
        }

        if (trunkRef.current) {
            const targetH = trunkProgress * 5 + 0.1
            trunkRef.current.scale.y = THREE.MathUtils.lerp(trunkRef.current.scale.y, targetH, 0.08)
            trunkRef.current.position.y = trunkRef.current.scale.y * 0.5
        }

        // Branches
        if (branchGroup1.current) {
            const s = branch1Progress
            branchGroup1.current.scale.setScalar(THREE.MathUtils.lerp(branchGroup1.current.scale.x, s, 0.08))
            if (trunkRef.current) branchGroup1.current.position.y = trunkRef.current.scale.y * 0.6
        }
        if (branchGroup2.current) {
            const s = branch2Progress
            branchGroup2.current.scale.setScalar(THREE.MathUtils.lerp(branchGroup2.current.scale.x, s, 0.08))
            if (trunkRef.current) branchGroup2.current.position.y = trunkRef.current.scale.y * 0.8
        }
        if (branchGroup3.current) {
            const s = branch3Progress
            branchGroup3.current.scale.setScalar(THREE.MathUtils.lerp(branchGroup3.current.scale.x, s, 0.08))
            if (trunkRef.current) branchGroup3.current.position.y = trunkRef.current.scale.y * 0.95
        }

        // Leaves
        if (leafGroup.current) {
            leafGroup.current.scale.setScalar(THREE.MathUtils.lerp(leafGroup.current.scale.x, leafProgress, 0.08))
            if (trunkRef.current) leafGroup.current.position.y = trunkRef.current.scale.y * 0.85
        }

        // Seed Pods
        if (podGroup.current) {
            podGroup.current.scale.setScalar(THREE.MathUtils.lerp(podGroup.current.scale.x, podProgress, 0.08))
            if (trunkRef.current) podGroup.current.position.y = trunkRef.current.scale.y * 0.7
        }

        // Flowers
        if (flowerGroup.current) {
            flowerGroup.current.scale.setScalar(THREE.MathUtils.lerp(flowerGroup.current.scale.x, flowerProgress, 0.08))
            if (trunkRef.current) flowerGroup.current.position.y = trunkRef.current.scale.y * 0.95
        }
    })

    return (
        <group ref={groupRef} position={[0, -3.5, 0]}>
            {/* Seed (always visible) */}
            <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.35, 16, 16]} />
                <meshStandardMaterial color="#8B4513" roughness={0.9} />
            </mesh>
            {/* Soil mound */}
            <mesh position={[0, -0.15, 0]} scale={[1.2, 0.3, 1.2]}>
                <sphereGeometry args={[0.5, 16, 8]} />
                <meshStandardMaterial color="#3e2723" roughness={1} />
            </mesh>

            {/* Trunk */}
            <mesh ref={trunkRef} scale={[1, 0.1, 1]}>
                <cylinderGeometry args={[0.08, 0.15, 1, 12]} />
                <meshStandardMaterial color="#5D4037" roughness={0.8} />
            </mesh>

            {/* Branch Group 1 - Low branches */}
            <group ref={branchGroup1} scale={[0, 0, 0]}>
                <mesh position={[0.6, 0.3, 0]} rotation={[0, 0, -0.8]}>
                    <cylinderGeometry args={[0.03, 0.06, 1.2, 8]} />
                    <meshStandardMaterial color="#5D4037" roughness={0.7} />
                </mesh>
                <mesh position={[-0.5, 0.4, 0.3]} rotation={[0.3, 0, 0.7]}>
                    <cylinderGeometry args={[0.03, 0.06, 1.0, 8]} />
                    <meshStandardMaterial color="#5D4037" roughness={0.7} />
                </mesh>
            </group>

            {/* Branch Group 2 - Mid branches */}
            <group ref={branchGroup2} scale={[0, 0, 0]}>
                <mesh position={[0.8, 0.2, -0.3]} rotation={[0.4, 0.5, -0.6]}>
                    <cylinderGeometry args={[0.025, 0.05, 1.4, 8]} />
                    <meshStandardMaterial color="#6D4C41" roughness={0.7} />
                </mesh>
                <mesh position={[-0.7, 0.3, -0.2]} rotation={[-0.3, 0.2, 0.8]}>
                    <cylinderGeometry args={[0.025, 0.05, 1.1, 8]} />
                    <meshStandardMaterial color="#6D4C41" roughness={0.7} />
                </mesh>
                <mesh position={[0.2, 0.1, 0.7]} rotation={[-0.5, 0.3, -0.3]}>
                    <cylinderGeometry args={[0.02, 0.04, 0.9, 8]} />
                    <meshStandardMaterial color="#6D4C41" roughness={0.7} />
                </mesh>
            </group>

            {/* Branch Group 3 - Top canopy branches */}
            <group ref={branchGroup3} scale={[0, 0, 0]}>
                <mesh position={[0.4, 0.5, 0.4]} rotation={[0.3, 0.8, -0.4]}>
                    <cylinderGeometry args={[0.02, 0.04, 0.8, 8]} />
                    <meshStandardMaterial color="#795548" roughness={0.6} />
                </mesh>
                <mesh position={[-0.3, 0.6, 0.3]} rotation={[-0.4, -0.5, 0.5]}>
                    <cylinderGeometry args={[0.02, 0.04, 0.7, 8]} />
                    <meshStandardMaterial color="#795548" roughness={0.6} />
                </mesh>
            </group>

            {/* Leaves cluster */}
            <group ref={leafGroup} scale={[0, 0, 0]}>
                {[
                    [0.9, 0.6, 0.1], [-0.7, 0.7, 0.4], [0.3, 0.8, -0.5],
                    [-0.4, 0.5, 0.6], [0.6, 0.4, 0.5], [-0.5, 0.3, -0.4],
                    [0.1, 0.9, 0.2], [-0.2, 0.6, -0.3], [0.7, 0.2, -0.2],
                    [0, 1, 0],
                ].map((pos, i) => (
                    <Leaf
                        key={i}
                        position={pos as [number, number, number]}
                        rotation={[Math.random(), Math.random(), Math.random()]}
                        scale={0.8 + Math.random() * 0.8}
                        color={i % 3 === 0 ? '#66BB6A' : i % 3 === 1 ? '#4CAF50' : '#2E7D32'}
                    />
                ))}
            </group>

            {/* Seed Pods */}
            <group ref={podGroup} scale={[0, 0, 0]}>
                <SeedPod position={[0.7, 0.4, 0.2]} scale={1.5} />
                <SeedPod position={[-0.6, 0.5, 0.1]} scale={1.2} />
                <SeedPod position={[0.3, 0.3, -0.5]} scale={1.0} />
                <SeedPod position={[-0.4, 0.6, -0.3]} scale={1.3} />
            </group>

            {/* Flowers (Full Bloom / Grand Finale) */}
            <group ref={flowerGroup} scale={[0, 0, 0]}>
                {[
                    [0.5, 0.8, 0.3], [-0.6, 0.9, -0.2], [0.1, 1.1, 0.4],
                    [-0.3, 0.7, 0.5], [0.7, 0.6, -0.3],
                ].map((pos, i) => (
                    <mesh key={i} position={pos as [number, number, number]}>
                        <sphereGeometry args={[0.1, 8, 8]} />
                        <meshStandardMaterial
                            color={i % 2 === 0 ? '#E91E63' : '#FF9800'}
                            emissive={i % 2 === 0 ? '#E91E63' : '#FF9800'}
                            emissiveIntensity={0.4}
                            roughness={0.4}
                        />
                    </mesh>
                ))}
            </group>
        </group>
    )
}

export default function SeedCanvas() {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768)
        check()
        window.addEventListener('resize', check)
        return () => window.removeEventListener('resize', check)
    }, [])

    return (
        <div
            className={`fixed z-[5] pointer-events-none transition-all duration-300 ${isMobile
                    ? 'bottom-0 right-0 w-[45vw] h-[35vh] opacity-40'
                    : 'top-0 right-0 w-[40vw] h-screen'
                }`}
        >
            <Canvas
                camera={{ position: [0, 1, 8], fov: 40 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.6} />
                <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" castShadow />
                <pointLight position={[-3, 2, -5]} intensity={0.5} color="#4CAF50" />

                <GrowingTree />

                <ContactShadows position={[0, -3.6, 0]} opacity={0.3} scale={10} blur={2} far={5} />
                <Environment preset="forest" />
            </Canvas>
        </div>
    )
}
