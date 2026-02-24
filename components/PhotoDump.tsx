'use client'

import { motion } from 'framer-motion'

interface PhotoDumpProps {
    title: string
    subtitle?: string
    photos: string[]
    layout?: 'masonry' | 'chaotic' | 'grid'
}

export default function PhotoDump({ title, subtitle, photos, layout = 'masonry' }: PhotoDumpProps) {
    const chaoticTransforms = [
        'rotate-[-3deg] translate-y-2',
        'rotate-[2deg] -translate-y-3',
        'rotate-[-1deg] translate-y-4',
        'rotate-[4deg] -translate-y-1',
        'rotate-[-2deg] translate-y-1',
        'rotate-[1deg] -translate-y-4',
        'rotate-[-4deg] translate-y-3',
        'rotate-[3deg] -translate-y-2',
    ]

    return (
        <div className="w-full">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-10"
            >
                <h3 className="text-3xl md:text-4xl font-black text-white mb-2 font-[family-name:var(--font-nunito)]">
                    {title}
                </h3>
                {subtitle && (
                    <p className="text-white/50 text-sm tracking-wide">{subtitle}</p>
                )}
            </motion.div>

            {/* Photo Grid */}
            {layout === 'chaotic' ? (
                <div className="flex flex-wrap justify-center gap-4 px-4">
                    {photos.map((url, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.5, rotate: Math.random() * 20 - 10 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            whileHover={{ scale: 1.1, rotate: 0, zIndex: 50 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05, type: 'spring', stiffness: 200 }}
                            className={`w-32 h-32 md:w-44 md:h-44 rounded-xl overflow-hidden border-2 border-white/10 shadow-xl cursor-pointer ${chaoticTransforms[i % chaoticTransforms.length]}`}
                        >
                            <img src={url} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                        </motion.div>
                    ))}
                </div>
            ) : layout === 'masonry' ? (
                <div className="columns-2 md:columns-3 lg:columns-4 gap-3 px-4">
                    {photos.map((url, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            className="mb-3 break-inside-avoid rounded-xl overflow-hidden border border-white/10 hover:border-[#4CAF50]/30 transition-colors group"
                        >
                            <img
                                src={url}
                                alt={`Photo ${i + 1}`}
                                className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                                style={{ height: `${150 + (i % 3) * 60}px` }}
                            />
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 px-4">
                    {photos.map((url, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            className="aspect-square rounded-xl overflow-hidden border border-white/10 hover:border-[#4CAF50]/30 transition-colors"
                        >
                            <img src={url} alt={`Photo ${i + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    )
}
