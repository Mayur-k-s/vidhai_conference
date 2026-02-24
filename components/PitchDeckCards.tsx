'use client'

import { motion } from 'framer-motion'

interface PitchCard {
    title: string
    team?: string
    summary: string
    imageUrl?: string
}

interface PitchDeckCardsProps {
    cards: PitchCard[]
}

export default function PitchDeckCards({ cards }: PitchDeckCardsProps) {
    return (
        <div className="w-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-10"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-4">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-emerald-400 text-[10px] font-bold tracking-[0.2em] uppercase">Technical Session 4</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-white font-[family-name:var(--font-nunito)]">
                    Student Pitch Deck
                </h3>
                <p className="text-white/50 text-sm mt-2">Business concepts presented by our brightest minds</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-4">
                {cards.map((card, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30, rotateX: 10 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        whileHover={{ y: -8, scale: 1.02 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, type: 'spring', stiffness: 200 }}
                        className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl p-6 cursor-pointer group overflow-hidden"
                    >
                        {/* Card Number */}
                        <span className="absolute top-4 right-4 text-[10px] font-mono text-white/20 font-bold">
                            #{String(i + 1).padStart(2, '0')}
                        </span>

                        {card.imageUrl && (
                            <div className="w-full h-36 rounded-xl overflow-hidden mb-4 border border-white/10">
                                <img src={card.imageUrl} alt={card.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                        )}

                        <h4 className="text-lg font-bold text-white mb-2 font-[family-name:var(--font-nunito)] group-hover:text-[#4CAF50] transition-colors">
                            {card.title}
                        </h4>
                        {card.team && (
                            <p className="text-[#4CAF50]/70 text-xs font-semibold tracking-wide mb-3">{card.team}</p>
                        )}
                        <p className="text-white/50 text-sm leading-relaxed">{card.summary}</p>

                        {/* Hover glow */}
                        <div className="absolute inset-0 rounded-2xl bg-[#4CAF50]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
