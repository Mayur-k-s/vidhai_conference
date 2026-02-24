'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TREE_CARDS = [
    { type: 'Student Speaker', name: 'Vijayasakthivel', topic: 'Bridging the Tax Gap: GSTs Role in Formalising the Informal Sector', photo: '/photos/Technical Session 1- TAX TRANSFORMATION IN INDIAFROM INFORMAL GTO DIGITAL TO UNIFIED/TOPIC Bridging the Tax Gap GSTs Role in Formalising the Informal Sector/speaker_Vijayasakthivel.JPG', x: '2%', y: '18%', delay: 0.3 },
    { type: 'Student Speaker', name: 'Sathwik Prabu', topic: 'How India Can Transition to a Unified Economic Tax System?', photo: '/photos/core_commitee_members/Sathwik Prabu.png', x: '3%', y: '42%', delay: 0.8 },
    { type: 'Student', name: 'Mizbha Nayab', topic: 'Taxing Influencers: The Rise of Digital Income Surveillance', photo: '/photos/Technical Session 1- TAX TRANSFORMATION IN INDIAFROM INFORMAL GTO DIGITAL TO UNIFIED/TOPIC TAXING INFLUENCERS THE RISE OF DIGITAL INCOME SURVEILLANCE/speaker_Mizbha Nayab.JPG', x: '1%', y: '65%', delay: 1.3 },
    { type: 'Expert Speaker', name: 'C.K. Kumaravel', topic: 'Success Story of an Entrepreneur', photo: '/photos/Special Session 1 Success story of an Entrepreneur /C K Kumaravel .JPG', x: '60%', y: '15%', delay: 0.5 },
    { type: 'Student Speaker', name: 'D. Selvakumar', topic: 'Leadership and Management', photo: '/photos/SPECIAL SESSION  LEADERSHIP AND MANAGEMENT /BY Mr. D SELVAKUMAR Founder of 123 Total Web Solutions.JPG', x: '62%', y: '38%', delay: 1.0 },
    { type: 'Guest Speaker', name: 'Vanitha Mohan', topic: 'Managing Trustee, SIRUTHULI', photo: '/photos/GUEST_OF_HONOUR_Mrs Vanitha_Mohan_Managing Trustee_SIRUTHULI /Vanitha Mohan.jpeg', x: '58%', y: '60%', delay: 1.5 },
]

export default function HeroVideo() {
    const [phase, setPhase] = useState<'intro' | 'tree' | 'hero'>('intro')
    const [showArrow, setShowArrow] = useState(false)
    const [cardsVisible, setCardsVisible] = useState(false)

    useEffect(() => {
        const t1 = setTimeout(() => setPhase('tree'), 2500)
        const t2 = setTimeout(() => setCardsVisible(true), 3500)
        const t3 = setTimeout(() => { setPhase('hero'); setShowArrow(true) }, 10000)
        return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
    }, [])

    const handleSkip = () => {
        if (phase !== 'hero') { setPhase('hero'); setShowArrow(true) }
    }

    return (
        <section className="relative w-full h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-[#040d08] cursor-pointer" onClick={handleSkip}>
            <svg className="absolute w-0 h-0">
                <defs>
                    <filter id="cvglow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                </defs>
            </svg>

            <AnimatePresence mode="wait">
                {phase === 'intro' && (
                    <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="relative z-20 flex flex-col items-center gap-6">
                        <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="w-28 h-28 rounded-full border-2 border-[#00e5ff]/40 bg-[#00e5ff]/10 flex items-center justify-center backdrop-blur-md">
                            <span className="text-[#00e5ff] text-4xl font-black font-[family-name:var(--font-nunito)]">S</span>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="space-y-2">
                            <h2 className="text-3xl md:text-5xl font-black text-white font-[family-name:var(--font-nunito)]">SICASA Coimbatore</h2>
                            <p className="text-[#00e5ff]/60 text-sm tracking-[0.3em] uppercase font-semibold">presents</p>
                        </motion.div>
                        <motion.div className="absolute w-44 h-44 rounded-full border border-[#00e5ff]/20" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: [0.8, 1.4], opacity: [0.4, 0] }} transition={{ duration: 2, repeat: Infinity }} />
                    </motion.div>
                )}

                {phase === 'tree' && (
                    <motion.div key="tree" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0 z-10">
                        <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="absolute top-6 left-0 right-0 z-20 text-center">
                            <h2 className="text-3xl md:text-5xl font-black text-white font-[family-name:var(--font-nunito)]">
                                Day 1: <span className="text-[#00e5ff]">12th December 2025</span>
                            </h2>
                        </motion.div>

                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.svg viewBox="0 0 600 800" className="w-[50vw] md:w-[35vw] h-auto max-h-[85vh]" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}>
                                {/* Trunk left */}
                                <motion.path d="M280 750 L280 500 Q280 450 260 400 L240 350 Q230 320 250 280 L275 200" stroke="#2E7D32" strokeWidth="20" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }} />
                                {/* Trunk right */}
                                <motion.path d="M320 750 L320 500 Q320 450 340 400 L360 350 Q370 320 350 280 L325 200" stroke="#2E7D32" strokeWidth="20" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }} />
                                {/* Left branches */}
                                {['M260 400 Q200 380 140 350', 'M250 320 Q180 300 110 260', 'M270 240 Q210 210 150 180'].map((d, i) => (
                                    <motion.path key={`lb${i}`} d={d} stroke="#388E3C" strokeWidth="8" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.8 + i * 0.2 }} />
                                ))}
                                {/* Right branches */}
                                {['M340 400 Q400 380 460 350', 'M350 320 Q420 300 490 260', 'M330 240 Q390 210 450 180'].map((d, i) => (
                                    <motion.path key={`rb${i}`} d={d} stroke="#388E3C" strokeWidth="8" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.9 + i * 0.2 }} />
                                ))}
                                {/* Foliage */}
                                {[{ cx: 300, cy: 150, r: 80 }, { cx: 220, cy: 180, r: 60 }, { cx: 380, cy: 180, r: 60 }, { cx: 160, cy: 220, r: 50 }, { cx: 440, cy: 220, r: 50 }, { cx: 300, cy: 100, r: 55 }, { cx: 200, cy: 140, r: 40 }, { cx: 400, cy: 140, r: 40 }].map((l, i) => (
                                    <motion.circle key={`fl${i}`} cx={l.cx} cy={l.cy} r={l.r} fill="#1B5E20" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 0.65 }} transition={{ duration: 0.6, delay: 1.0 + i * 0.1 }} />
                                ))}
                                {/* Glowing roots */}
                                {['M280 750 Q240 780 180 790', 'M320 750 Q360 780 420 790', 'M300 750 L300 810', 'M280 750 Q260 800 200 810', 'M320 750 Q340 800 400 810'].map((d, i) => (
                                    <motion.path key={`rt${i}`} d={d} stroke="#00e5ff" strokeWidth="3" fill="none" strokeLinecap="round" filter="url(#cvglow)" opacity={0.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 0.5 + i * 0.2 }} />
                                ))}
                                {/* Root nodes */}
                                {[{ cx: 180, cy: 790 }, { cx: 420, cy: 790 }, { cx: 300, cy: 810 }, { cx: 200, cy: 810 }, { cx: 400, cy: 810 }].map((n, i) => (
                                    <motion.circle key={`nd${i}`} cx={n.cx} cy={n.cy} r={4} fill="#00e5ff" filter="url(#cvglow)" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.5, 1] }} transition={{ duration: 1, delay: 1.5 + i * 0.15, repeat: Infinity, repeatDelay: 2 }} />
                                ))}
                            </motion.svg>
                        </div>

                        {/* Speaker cards */}
                        {cardsVisible && TREE_CARDS.map((card, i) => (
                            <motion.div key={i} className="absolute z-20" style={{ left: card.x, top: card.y }} initial={{ opacity: 0, scale: 0.5, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.6, delay: card.delay, ease: [0.16, 1, 0.3, 1] }}>
                                <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }} className="flex items-start gap-2 px-3 py-2 rounded-xl bg-white/[0.08] backdrop-blur-xl border border-white/15 shadow-lg max-w-[170px] md:max-w-[210px]">
                                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-[#00e5ff]/20">
                                        <img src={card.photo} alt={card.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="text-[8px] font-bold text-[#00e5ff] tracking-wider uppercase block">{card.type}</span>
                                        <p className="text-white text-[11px] font-bold leading-tight truncate">{card.name}</p>
                                        <p className="text-white/50 text-[8px] leading-tight mt-0.5 line-clamp-2">{card.topic}</p>
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}

                        {/* Circuit grid at bottom */}
                        <div className="absolute bottom-0 left-0 right-0 h-28 z-0 overflow-hidden pointer-events-none">
                            <svg viewBox="0 0 1200 112" className="w-full h-full" preserveAspectRatio="none">
                                {[18, 38, 58, 80, 100].map((y, i) => <motion.line key={i} x1={0} y1={y} x2={1200} y2={y} stroke="#00e5ff" strokeWidth="1" opacity={0.12} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: i * 0.2 }} />)}
                                {[100, 250, 400, 550, 700, 850, 1000, 1150].map((x, i) => <motion.line key={i} x1={x} y1={0} x2={x} y2={112} stroke="#00e5ff" strokeWidth="1" opacity={0.08} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: i * 0.1 }} />)}
                            </svg>
                        </div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
                            <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                                <div className="px-5 py-2 rounded-full bg-[#00e5ff]/10 border border-[#00e5ff]/30">
                                    <span className="text-[#00e5ff] text-xs font-bold tracking-wider uppercase">View More</span>
                                </div>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}

                {phase === 'hero' && (
                    <motion.div key="hero" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="relative z-10 space-y-8 max-w-5xl px-6">
                        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 backdrop-blur-md">
                            <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
                            <span className="text-[#4CAF50] font-bold tracking-[0.2em] text-xs uppercase">12th & 13th December 2025</span>
                        </motion.div>
                        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }} className="text-7xl md:text-8xl lg:text-[10rem] font-black tracking-tighter text-white leading-[0.9] font-[family-name:var(--font-nunito)]">
                            Vidh<span className="text-[#4CAF50]">.</span>ai
                        </motion.h1>
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-lg md:text-2xl font-light text-white/70 max-w-2xl mx-auto leading-relaxed">
                            Special edition on National Conference Vidh.ai by <span className="text-white font-medium italic">The Bottom Line</span>
                        </motion.p>
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="flex items-center justify-center gap-3 text-white/30 text-xs tracking-widest uppercase">
                            <span>SICASA Coimbatore</span><span className="w-1 h-1 rounded-full bg-[#4CAF50]/50" /><span>ICAI</span>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {phase !== 'hero' && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }} className="absolute bottom-6 right-6 z-30 text-white/20 text-[10px] tracking-widest uppercase">Click to skip</motion.p>}

            <AnimatePresence>
                {showArrow && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 cursor-pointer" onClick={(e) => { e.stopPropagation(); window.scrollTo({ top: window.innerHeight, behavior: 'smooth' }) }}>
                        <span className="text-white/50 text-[10px] font-bold tracking-[0.3em] uppercase">Scroll Down</span>
                        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                            <svg className="w-5 h-5 text-[#4CAF50]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
