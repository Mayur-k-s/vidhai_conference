'use client'

import { motion } from 'framer-motion'

interface GrandFinaleProps {
    btsPhotos: string[]
    feedbackLink?: string
}

export default function GrandFinale({ btsPhotos, feedbackLink = '#' }: GrandFinaleProps) {
    return (
        <div className="w-full space-y-20">
            {/* BTS Montage */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center"
            >
                <h3 className="text-3xl md:text-4xl font-black text-white mb-2 font-[family-name:var(--font-nunito)]">
                    Behind the Scenes
                </h3>
                <p className="text-white/40 text-sm mb-8">The unsung heroes who made it happen</p>

                <div className="flex flex-wrap justify-center gap-3 px-4">
                    {btsPhotos.map((url, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.06, type: 'spring' }}
                            className="w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden border border-white/10 hover:border-[#4CAF50]/40 transition-all duration-300 hover:scale-105"
                        >
                            <img src={url} alt={`BTS ${i + 1}`} className="w-full h-full object-cover" />
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Gratitude */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center px-6 max-w-3xl mx-auto"
            >
                <div className="relative py-16">
                    {/* Decorative lines */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-transparent to-[#4CAF50]/50" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-t from-transparent to-[#4CAF50]/50" />

                    <h2 className="text-5xl md:text-7xl font-black text-white mb-6 font-[family-name:var(--font-nunito)]">
                        Thank <span className="text-[#4CAF50]">You</span>
                    </h2>
                    <p className="text-white/60 text-lg leading-relaxed">
                        To every speaker, participant, organizer, and attendee — your energy and passion made Vidh.ai an unforgettable experience. Together, we planted seeds of knowledge that will grow into forests of innovation.
                    </p>
                </div>
            </motion.div>

            {/* CTA - Feedback Link */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-center pb-8"
            >
                <a
                    href={feedbackLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-[#4CAF50] hover:bg-[#43a047] text-white font-bold text-lg tracking-wide shadow-2xl shadow-[#4CAF50]/30 hover:shadow-[#4CAF50]/50 transition-all duration-300 hover:-translate-y-1"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Share Your Feedback
                </a>
                <p className="text-white/30 text-xs mt-4 tracking-wider">Your feedback helps us grow 🌱</p>
            </motion.div>

            {/* Footer */}
            <footer className="text-center py-8 border-t border-white/5">
                <p className="text-white/20 text-xs tracking-widest uppercase">
                    © 2025 Vidh.ai Conference — Growing Sustainable Futures
                </p>
            </footer>
        </div>
    )
}
