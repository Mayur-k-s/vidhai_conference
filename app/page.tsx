'use client'

import dynamic from "next/dynamic";

// Load all interactive content client-side only to avoid hydration mismatches
// from framer-motion, Three.js, and other browser-dependent libraries
const PageContent = dynamic(() => import("@/components/PageContent"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-[#0a1a0f]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-[#4CAF50] border-t-transparent rounded-full animate-spin" />
        <p className="text-white/40 text-sm tracking-widest uppercase">Loading Vidh.ai</p>
      </div>
    </div>
  ),
});

export default function Home() {
  return <PageContent />;
}
