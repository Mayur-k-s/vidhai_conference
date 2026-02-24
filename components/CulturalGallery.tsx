'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { urlFor } from '@/sanity/lib/image'

interface Gallery {
    title: string
    description: string
    images: any[]
}

export default function CulturalGallery({ galleryData }: { galleryData: Gallery }) {
    const [selectedId, setSelectedId] = useState<number | null>(null)

    if (!galleryData) return null

    return (
        <div className="w-full max-w-6xl mx-auto p-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[#1B3022] font-[family-name:var(--font-nunito)]">
                    {galleryData.title}
                </h2>
                <p className="text-lg opacity-80 max-w-2xl mx-auto text-[#1B3022]">
                    {galleryData.description}
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
                {galleryData.images?.map((image, index) => (
                    <motion.div
                        layoutId={`card-${index}`}
                        key={index}
                        onClick={() => setSelectedId(index)}
                        className={`cursor-pointer overflow-hidden rounded-xl relative group ${index % 3 === 0 ? 'md:col-span-2 md:row-span-2' : ''
                            }`}
                        whileHover={{ scale: 1.02 }}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={urlFor(image).height(600).url()}
                            alt="Cultural Event"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-[#4CAF50]/20 transition-colors duration-300" />
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedId !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedId(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B3022]/80 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            layoutId={`card-${selectedId}`}
                            className="relative max-w-5xl max-h-[90vh] rounded-2xl overflow-hidden glass-card bg-white/90"
                            onClick={(e: React.MouseEvent) => e.stopPropagation()}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={urlFor(galleryData.images[selectedId]).url()}
                                alt="Expanded view"
                                className="w-full h-full object-contain max-h-[85vh]"
                            />
                            <button
                                onClick={() => setSelectedId(null)}
                                className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 rounded-full p-2 text-white transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
