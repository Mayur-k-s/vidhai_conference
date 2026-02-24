'use client'

import dynamic from 'next/dynamic'

const SeedCanvas = dynamic(() => import('./SeedCanvas'), {
    ssr: false,
    loading: () => <div className="h-full w-full flex items-center justify-center text-green-500/50">Loading 3D Experience...</div>
})

export default function SceneWrapper() {
    return <SeedCanvas />
}
