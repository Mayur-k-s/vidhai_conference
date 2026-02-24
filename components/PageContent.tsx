'use client'

import { useState } from 'react';
import { motion } from 'framer-motion';
import SceneWrapper from "@/components/SceneWrapper";
import IntroAnimation from "@/components/IntroAnimation";
import HeroVideo from "@/components/HeroVideo";
import SessionCard from "@/components/SessionCard";
import PhotoDump from "@/components/PhotoDump";
import PitchDeckCards from "@/components/PitchDeckCards";
import GrandFinale from "@/components/GrandFinale";
import Lightbox from "@/components/Lightbox";

// ─── Plant / Sapling Background Animation ───────────────────────────
const PLANTS = [
    { left: '5%', height: 180, delay: 0, stem: '#2E7D32', leaf: '#4CAF50' },
    { left: '15%', height: 120, delay: 1.5, stem: '#1B5E20', leaf: '#66BB6A' },
    { left: '25%', height: 200, delay: 0.8, stem: '#388E3C', leaf: '#81C784' },
    { left: '70%', height: 160, delay: 2.0, stem: '#2E7D32', leaf: '#4CAF50' },
    { left: '80%', height: 140, delay: 0.5, stem: '#1B5E20', leaf: '#A5D6A7' },
    { left: '90%', height: 190, delay: 1.2, stem: '#388E3C', leaf: '#66BB6A' },
    { left: '35%', height: 100, delay: 3.0, stem: '#2E7D32', leaf: '#81C784' },
    { left: '55%', height: 150, delay: 2.5, stem: '#1B5E20', leaf: '#4CAF50' },
    { left: '95%', height: 110, delay: 1.8, stem: '#388E3C', leaf: '#A5D6A7' },
    { left: '45%', height: 130, delay: 0.3, stem: '#2E7D32', leaf: '#66BB6A' },
]

function PlantBackground() {
    return (
        <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden">
            {PLANTS.map((plant, i) => (
                <motion.div
                    key={i}
                    className="absolute bottom-0"
                    style={{ left: plant.left }}
                    initial={{ opacity: 0, scaleY: 0 }}
                    animate={{ opacity: 0.08, scaleY: 1 }}
                    transition={{ duration: 3, delay: plant.delay, ease: 'easeOut' }}
                >
                    <motion.svg
                        width="40"
                        height={plant.height}
                        viewBox={`0 0 40 ${plant.height}`}
                        className="origin-bottom"
                        animate={{ rotate: [0, 1.5, -1.5, 0] }}
                        transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        {/* Stem */}
                        <line x1="20" y1={plant.height} x2="20" y2="20" stroke={plant.stem} strokeWidth="2" />
                        {/* Left Leaves */}
                        <ellipse cx="12" cy={plant.height * 0.4} rx="10" ry="5" fill={plant.leaf} transform={`rotate(-30, 12, ${plant.height * 0.4})`} />
                        <ellipse cx="14" cy={plant.height * 0.6} rx="8" ry="4" fill={plant.leaf} transform={`rotate(-20, 14, ${plant.height * 0.6})`} opacity="0.7" />
                        {/* Right Leaves */}
                        <ellipse cx="28" cy={plant.height * 0.3} rx="10" ry="5" fill={plant.leaf} transform={`rotate(30, 28, ${plant.height * 0.3})`} />
                        <ellipse cx="26" cy={plant.height * 0.55} rx="8" ry="4" fill={plant.leaf} transform={`rotate(25, 26, ${plant.height * 0.55})`} opacity="0.7" />
                        {/* Top leaf / bud */}
                        <ellipse cx="20" cy="15" rx="7" ry="12" fill={plant.leaf} opacity="0.9" />
                    </motion.svg>
                </motion.div>
            ))}

            {/* Floating leaf particles */}
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={`leaf-${i}`}
                    className="absolute"
                    style={{ left: `${10 + Math.random() * 80}%`, top: `${Math.random() * 100}%` }}
                    animate={{
                        y: [0, -60, -120],
                        x: [0, (Math.random() - 0.5) * 80],
                        rotate: [0, 360],
                        opacity: [0, 0.15, 0],
                    }}
                    transition={{
                        duration: 8 + Math.random() * 6,
                        repeat: Infinity,
                        delay: Math.random() * 10,
                        ease: 'easeInOut',
                    }}
                >
                    <svg width="12" height="8" viewBox="0 0 12 8">
                        <ellipse cx="6" cy="4" rx="6" ry="3" fill="#4CAF50" />
                        <line x1="2" y1="4" x2="10" y2="4" stroke="#2E7D32" strokeWidth="0.5" />
                    </svg>
                </motion.div>
            ))}
        </div>
    )
}

// ─── REAL DATA from uploaded photos ─────────────────────────────────

// Core Committee Members
const coreCommittee = [
    { name: "CA. Muthukumar K", role: "SICASA Chairman", photo: "/photos/core_commitee_members/CA. MUTHUKUMAR K - SICASA Chairman.jpeg" },
    { name: "Sabarish Shankaran", role: "Core Committee", photo: "/photos/core_commitee_members/Sabarish Shankaran.jpg" },
    { name: "Sujith", role: "Core Committee", photo: "/photos/core_commitee_members/Sujith.jpg" },
    { name: "Girisa", role: "Core Committee", photo: "/photos/core_commitee_members/Girisa.jpg" },
    { name: "Sureka", role: "Core Committee", photo: "/photos/core_commitee_members/SUREKA.jpg" },
    { name: "Subulaxman", role: "Core Committee", photo: "/photos/core_commitee_members/SUBULAXMAN.jpg" },
    { name: "Gokul", role: "Editor", photo: "/photos/core_commitee_members/GOKUL EDITOR.jpg" },
];

// Technical Session 1: Tax Transformation in India
const techSession1Speakers = [
    { name: "Vijayasakthivel", topic: "Bridging the Tax Gap: GST's Role in Formalising the Informal Sector", photo: "/photos/Technical Session 1- TAX TRANSFORMATION IN INDIAFROM INFORMAL GTO DIGITAL TO UNIFIED/TOPIC Bridging the Tax Gap GSTs Role in Formalising the Informal Sector/speaker_Vijayasakthivel.JPG" },
    { name: "Sathwik Prabu", topic: "How India Can Transition to a Unified Economic Tax System?", photo: "/photos/core_commitee_members/Sathwik Prabu.png" },
    { name: "Mizbha Nayab", topic: "Taxing Influencers: The Rise of Digital Income Surveillance", photo: "/photos/Technical Session 1- TAX TRANSFORMATION IN INDIAFROM INFORMAL GTO DIGITAL TO UNIFIED/TOPIC TAXING INFLUENCERS THE RISE OF DIGITAL INCOME SURVEILLANCE/speaker_Mizbha Nayab.JPG" },
];

// Technical Session 2: Colloquy
const techSession2Topics = [
    {
        title: "AI-Driven CA Tools: Shared Accountability or Sole Professional Liability",
        speakers: [
            { name: "Divya Prathosh", photo: "/photos/Technical Session 2 /AI-Driven CA Tools Shared Accountability or Sole Professional Liability/Speaker 1 Divya Prathosh.JPG" },
            { name: "Sri Surya Ramesh Chandran", photo: "/photos/Technical Session 2 /AI-Driven CA Tools Shared Accountability or Sole Professional Liability/Speaker 2  Sri Surya Ramesh Chandran.JPG" },
        ],
    },
    {
        title: "Cryptocurrency Gains: Full Taxation or Relaxed Approach for Innovation",
        speakers: [
            { name: "Md Shahid Dayer", photo: "/photos/Technical Session 2 /Cryptocurrency Gains_Full Taxation or Relaxed Approach for Innovation /Speaker 1_Md Shahid Dayer.JPG" },
            { name: "Sujith V", photo: "/photos/Technical Session 2 /Cryptocurrency Gains_Full Taxation or Relaxed Approach for Innovation /Speaker 2 Sujith V.JPG" },
        ],
    },
];

// Motivational & Special Sessions
const ckKumaravel = {
    name: "C.K. Kumaravel",
    photo: "/photos/Special Session 1 Success story of an Entrepreneur /C K Kumaravel .JPG",
    topic: "Success Story of an Entrepreneur",
    quote: "Dream big, start small, and never stop growing.",
};

const dSelvakumar = {
    name: "Mr. D. Selvakumar",
    photo: "/photos/SPECIAL SESSION  LEADERSHIP AND MANAGEMENT /BY Mr. D SELVAKUMAR Founder of 123 Total Web Solutions.JPG",
    topic: "Leadership and Management",
    role: "Founder of 123 Total Web Solutions",
};

const vanithaMohan = {
    name: "Mrs. Vanitha Mohan",
    photo: "/photos/GUEST_OF_HONOUR_Mrs Vanitha_Mohan_Managing Trustee_SIRUTHULI /Vanitha Mohan.jpeg",
    sessionPhoto: "/photos/GUEST_OF_HONOUR_Mrs Vanitha_Mohan_Managing Trustee_SIRUTHULI /KY1A9016.JPG",
    role: "Managing Trustee, SIRUTHULI",
};

const caRamaswamy = {
    name: "CA G. Ramaswamy",
    photo: "/photos/CA G Ramaswamy Past President ICAI/KY1A9156.JPG",
    role: "Past President, ICAI",
};

// Pitch Deck Data
const pitchDeckData = [
    { title: "EcoTrack", team: "Team Alpha", summary: "AI-powered carbon footprint tracker for campus sustainability." },
    { title: "Agri-Sense", team: "Team Beta", summary: "IoT soil health monitor for precision farming assistance." },
    { title: "MedConnect", team: "Team Gamma", summary: "Telemedicine platform bridging rural healthcare gaps." },
    { title: "LearnLoop", team: "Team Delta", summary: "Gamified microlearning for competitive exam preparation." },
    { title: "SafeRoute", team: "Team Epsilon", summary: "ML-powered real-time safe navigation for night commuters." },
    { title: "WasteWise", team: "Team Zeta", summary: "Smart waste segregation using computer vision at source." },
];

// Collect all session photos for photo dumps
const allSessionPhotos = [
    ...techSession1Speakers.map(s => s.photo),
    ...techSession2Topics.flatMap(t => t.speakers.map(s => s.photo)),
    ckKumaravel.photo,
    dSelvakumar.photo,
    vanithaMohan.photo,
    vanithaMohan.sessionPhoto,
    caRamaswamy.photo,
];

const btsCandidPhotos = coreCommittee.map(m => m.photo);

// ─── Page Component ─────────────────────────────────────────────────

export default function PageContent() {
    const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

    const openPhoto = (src: string, alt: string) => setLightbox({ src, alt });

    return (
        <div className="relative w-full overflow-x-hidden bg-[#0a1a0f] text-white font-sans">
            {/* Lightbox Modal */}
            <Lightbox src={lightbox?.src || null} alt={lightbox?.alt} onClose={() => setLightbox(null)} />
            {/* Intro Animation */}
            <IntroAnimation />

            {/* Fixed 3D Scene: Growing Seed on the right */}
            <SceneWrapper />

            {/* Plant/Sapling Background Animation */}
            <PlantBackground />

            {/* ═══════════════ SECTION 1: Hero Transition ═══════════════ */}
            <HeroVideo />

            {/* ═══════════════ SECTION 2: Core Committee ═══════════════ */}
            <section className="relative z-10 min-h-screen flex items-center py-20 px-4 md:px-8">
                <div className="max-w-5xl mx-auto md:mr-auto md:ml-16 lg:ml-24 w-full">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#4CAF50]/20 bg-[#4CAF50]/5 backdrop-blur-md">
                            <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
                            <span className="text-[#4CAF50] text-[10px] font-bold tracking-[0.2em] uppercase">SICASA Coimbatore</span>
                        </div>

                        <h2 className="text-4xl md:text-6xl font-black text-white font-[family-name:var(--font-nunito)] leading-tight">
                            The Seeds We <span className="text-[#4CAF50]">Planted</span>
                        </h2>
                        <p className="text-white/50 text-lg max-w-lg leading-relaxed">
                            Meet the dedicated core committee who nurtured Vidh.ai from concept to reality.
                        </p>

                        {/* Core Committee Member Cards */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                            {coreCommittee.map((member, i) => (
                                <div
                                    key={i}
                                    className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-[#4CAF50]/40 transition-all duration-500 hover:scale-[1.03]"
                                >
                                    <div className="aspect-[3/4] cursor-pointer" onClick={() => openPhoto(member.photo, member.name)}>
                                        <img
                                            src={member.photo}
                                            alt={member.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3">
                                        <p className="text-white text-sm font-bold leading-tight">{member.name}</p>
                                        <p className="text-[#4CAF50] text-[10px] font-semibold tracking-wider uppercase">{member.role}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ SECTION 3: Day 1 – The Sprouting ═══════════════ */}
            <section className="relative z-10 py-20 px-4 md:px-8">
                <div className="max-w-5xl mx-auto md:mr-auto md:ml-16 lg:ml-24 w-full space-y-12">
                    {/* Section Header */}
                    <div className="mb-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#4CAF50]/20 bg-[#4CAF50]/5 backdrop-blur-md mb-4">
                            <span className="text-[#4CAF50] text-[10px] font-bold tracking-[0.2em] uppercase">Day 1 — National Conference Vidh.ai</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white font-[family-name:var(--font-nunito)] leading-tight">
                            The <span className="text-[#4CAF50]">Sprouting</span>
                        </h2>
                    </div>

                    {/* Technical Session 1: Tax Transformation */}
                    <div className="space-y-6">
                        <h3 className="text-2xl md:text-3xl font-bold text-white/90 font-[family-name:var(--font-nunito)]">
                            📋 Technical Session 1 — <span className="text-[#4CAF50]">Tax Transformation in India</span>
                        </h3>
                        <p className="text-white/40 text-sm">From Informal to Digital to Unified</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {techSession1Speakers.map((speaker, i) => (
                                <div key={i} className="group relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl hover:border-[#4CAF50]/30 transition-all duration-500 cursor-pointer" onClick={() => openPhoto(speaker.photo, speaker.name)}>
                                    <div className="aspect-[4/3] overflow-hidden">
                                        <img
                                            src={speaker.photo}
                                            alt={speaker.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                    <div className="p-4 space-y-2">
                                        <p className="text-white font-bold text-base">{speaker.name}</p>
                                        <p className="text-white/50 text-xs leading-relaxed">{speaker.topic}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Motivational Session 1: C.K. Kumaravel */}
                    <SessionCard
                        type="motivational"
                        title={ckKumaravel.topic}
                        speaker={ckKumaravel.name}
                        speakerImageUrl={ckKumaravel.photo}
                        quote={ckKumaravel.quote}
                        index={1}
                    />

                    {/* Technical Session 2: Colloquy */}
                    <div className="space-y-6">
                        <h3 className="text-2xl md:text-3xl font-bold text-white/90 font-[family-name:var(--font-nunito)]">
                            📋 Technical Session 2 — <span className="text-[#4CAF50]">Colloquy</span>
                        </h3>

                        {techSession2Topics.map((topic, ti) => (
                            <div key={ti} className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl p-6 space-y-4">
                                <h4 className="text-lg font-bold text-white/90">{topic.title}</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    {topic.speakers.map((speaker, si) => (
                                        <div key={si} className="group relative rounded-xl overflow-hidden border border-white/5 cursor-pointer" onClick={() => openPhoto(speaker.photo, speaker.name)}>
                                            <div className="aspect-[4/3] overflow-hidden">
                                                <img
                                                    src={speaker.photo}
                                                    alt={speaker.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                />
                                            </div>
                                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                                                <p className="text-white font-semibold text-sm">{speaker.name}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Motivational Session 2: D. Selvakumar */}
                    <SessionCard
                        type="motivational"
                        title={dSelvakumar.topic}
                        speaker={dSelvakumar.name}
                        speakerImageUrl={dSelvakumar.photo}
                        summary={`${dSelvakumar.role} — An inspiring session on leadership principles and modern management strategies.`}
                        index={3}
                    />
                </div>
            </section>

            {/* ═══════════════ SECTION 4: Day 1 Highlights ═══════════════ */}
            <section className="relative z-10 py-20 px-4 md:px-8">
                <div className="max-w-6xl mx-auto space-y-20">
                    <PhotoDump
                        title="📸 Day 1 Session Highlights"
                        subtitle="Moments from the sessions that shaped Day 1"
                        photos={[
                            ...techSession1Speakers.map(s => s.photo),
                            ckKumaravel.photo,
                            dSelvakumar.photo,
                            ...techSession2Topics.flatMap(t => t.speakers.map(s => s.photo)),
                        ]}
                        layout="chaotic"
                    />
                </div>
            </section>

            {/* ═══════════════ SECTION 5: Day 2 – Full Bloom ═══════════════ */}
            <section className="relative z-10 py-20 px-4 md:px-8">
                <div className="max-w-5xl mx-auto md:mr-auto md:ml-16 lg:ml-24 w-full space-y-12">
                    {/* Section Header */}
                    <div className="mb-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/5 backdrop-blur-md mb-4">
                            <span className="text-amber-400 text-[10px] font-bold tracking-[0.2em] uppercase">Day 2 — National Conference Vidh.ai</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white font-[family-name:var(--font-nunito)] leading-tight">
                            Full <span className="text-amber-400">Bloom</span>
                        </h2>
                    </div>

                    {/* Guest of Honour: Mrs. Vanitha Mohan */}
                    <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/[0.08] to-amber-500/[0.02] backdrop-blur-xl p-6 md:p-8 space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
                            <span className="text-amber-400 text-[10px] font-bold tracking-[0.2em] uppercase">Guest of Honour</span>
                        </div>
                        <div className="flex flex-col md:flex-row gap-6 items-center">
                            <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-amber-500/30 flex-shrink-0">
                                <img src={vanithaMohan.photo} alt={vanithaMohan.name} className="w-full h-full object-cover cursor-pointer" onClick={() => openPhoto(vanithaMohan.photo, vanithaMohan.name)} />
                            </div>
                            <div className="space-y-2 text-center md:text-left">
                                <h3 className="text-2xl md:text-3xl font-black text-white">{vanithaMohan.name}</h3>
                                <p className="text-amber-400 font-semibold">{vanithaMohan.role}</p>
                            </div>
                        </div>
                        <div className="rounded-xl overflow-hidden border border-white/10 mt-4">
                            <img src={vanithaMohan.sessionPhoto} alt={`${vanithaMohan.name} session`} className="w-full rounded-xl cursor-pointer" onClick={() => openPhoto(vanithaMohan.sessionPhoto, `${vanithaMohan.name} session`)} />
                        </div>
                    </div>

                    {/* CA G. Ramaswamy */}
                    <SessionCard
                        type="special"
                        title="Insights from a Chartered Accountancy Legend"
                        speaker={caRamaswamy.name}
                        speakerImageUrl={caRamaswamy.photo}
                        summary={`${caRamaswamy.role} — Sharing decades of wisdom on professional excellence and ethical practice.`}
                        index={2}
                    />
                </div>
            </section>

            {/* ═══════════════ SECTION 6: The Grand Finale ═══════════════ */}
            <section className="relative z-10 py-20 px-4 md:px-8">
                <div className="max-w-6xl mx-auto space-y-20">
                    <div className="text-center mb-8">
                        <h2 className="text-4xl md:text-6xl font-black text-white font-[family-name:var(--font-nunito)]">
                            The Grand <span className="text-[#4CAF50]">Finale</span>
                        </h2>
                    </div>

                    {/* Pitch Deck */}
                    <PitchDeckCards cards={pitchDeckData} />

                    {/* BTS + Thank You + CTA */}
                    <GrandFinale
                        btsPhotos={btsCandidPhotos}
                        feedbackLink="https://forms.google.com/your-feedback-link"
                    />
                </div>
            </section>
        </div>
    );
}
