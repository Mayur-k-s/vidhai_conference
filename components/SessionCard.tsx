'use client'

import { motion } from 'framer-motion'

interface SessionCardProps {
    type: 'technical' | 'motivational' | 'special' | 'panel'
    title: string
    speaker?: string
    topic?: string
    quote?: string
    summary?: string
    chairmanName?: string
    imageUrl?: string
    chairmanImageUrl?: string
    speakerImageUrl?: string
    photos?: string[]
    index?: number
}

const typeColors = {
    technical: { bg: 'from-emerald-500/20 to-teal-500/10', border: 'border-emerald-500/30', badge: 'bg-emerald-500', text: 'text-emerald-400' },
    motivational: { bg: 'from-amber-500/20 to-orange-500/10', border: 'border-amber-500/30', badge: 'bg-amber-500', text: 'text-amber-400' },
    special: { bg: 'from-violet-500/20 to-purple-500/10', border: 'border-violet-500/30', badge: 'bg-violet-500', text: 'text-violet-400' },
    panel: { bg: 'from-sky-500/20 to-blue-500/10', border: 'border-sky-500/30', badge: 'bg-sky-500', text: 'text-sky-400' },
}

export default function SessionCard({
    type,
    title,
    speaker,
    topic,
    quote,
    summary,
    chairmanName,
    imageUrl,
    chairmanImageUrl,
    speakerImageUrl,
    photos,
    index = 0,
}: SessionCardProps) {
    const colors = typeColors[type]

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
            className={`relative rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.bg} backdrop-blur-xl p-6 md:p-8 overflow-hidden group hover:scale-[1.02] transition-transform duration-300`}
        >
            {/* Type Badge */}
            <div className="flex items-center gap-2 mb-4">
                <span className={`w-2.5 h-2.5 rounded-full ${colors.badge}`} />
                <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${colors.text}`}>
                    {type === 'panel' ? 'Panel Discussion' : `${type} Session`}
                </span>
            </div>

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3 font-[family-name:var(--font-nunito)]">
                {title}
            </h3>

            {/* Speaker */}
            {speaker && (
                <div className="flex items-center gap-4 mb-4">
                    {speakerImageUrl && (
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/20 flex-shrink-0">
                            <img src={speakerImageUrl} alt={speaker} className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div>
                        <p className="text-white/90 font-semibold text-lg">{speaker}</p>
                        {topic && <p className="text-white/50 text-sm">{topic}</p>}
                    </div>
                </div>
            )}

            {/* Quote */}
            {quote && (
                <blockquote className="border-l-3 border-[#4CAF50]/50 pl-4 my-4 italic text-white/70 text-sm leading-relaxed">
                    &ldquo;{quote}&rdquo;
                </blockquote>
            )}

            {/* Summary */}
            {summary && (
                <p className="text-white/60 text-sm leading-relaxed mb-4">{summary}</p>
            )}

            {/* Chairman */}
            {chairmanName && (
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
                    {chairmanImageUrl && (
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 flex-shrink-0">
                            <img src={chairmanImageUrl} alt={chairmanName} className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div>
                        <p className="text-white/40 text-[10px] tracking-widest uppercase">Session Chairman</p>
                        <p className="text-white/70 text-sm font-medium">{chairmanName}</p>
                    </div>
                </div>
            )}

            {/* Photo Grid */}
            {photos && photos.length > 0 && (
                <div className="mt-5 grid grid-cols-3 gap-2">
                    {photos.slice(0, 6).map((url, i) => (
                        <div
                            key={i}
                            className="aspect-square rounded-lg overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors"
                        >
                            <img src={url} alt={`Session photo ${i + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                        </div>
                    ))}
                </div>
            )}

            {/* Decorative glow */}
            <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full ${colors.badge} opacity-5 blur-3xl pointer-events-none`} />
        </motion.div>
    )
}
