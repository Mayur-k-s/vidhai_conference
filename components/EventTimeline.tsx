'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { urlFor } from '@/sanity/lib/image'

interface Event {
    _id: string
    title: string
    day: 'day1' | 'day2'
    startTime: string
    endTime: string
    description: string
    learnings: string[]
    image: any
}

export default function EventTimeline({ events }: { events: Event[] }) {
    const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1')

    const day1Events = events.filter(e => e.day === 'day1')
    const day2Events = events.filter(e => e.day === 'day2')
    const activeEvents = activeDay === 'day1' ? day1Events : day2Events

    return (
        <div className="w-full mx-auto">
            {/* Day Toggles */}
            <div className="flex justify-center mb-12 gap-4">
                <button
                    onClick={() => setActiveDay('day1')}
                    className={`px-8 py-3 rounded-full transition-all duration-300 font-semibold text-sm tracking-wide ${activeDay === 'day1'
                        ? 'bg-[#4CAF50] text-white shadow-lg shadow-green-600/20 scale-105'
                        : 'bg-white/40 text-[#1B3022] hover:bg-white/60 border border-[#1B3022]/10'
                        }`}
                >
                    Day 1
                </button>
                <button
                    onClick={() => setActiveDay('day2')}
                    className={`px-8 py-3 rounded-full transition-all duration-300 font-semibold text-sm tracking-wide ${activeDay === 'day2'
                        ? 'bg-[#4CAF50] text-white shadow-lg shadow-green-600/20 scale-105'
                        : 'bg-white/40 text-[#1B3022] hover:bg-white/60 border border-[#1B3022]/10'
                        }`}
                >
                    Day 2
                </button>
            </div>

            <div className="relative">
                {/* Vertical Line - Organic Green */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-[#4CAF50]/20 rounded-full" />

                <div className="space-y-16">
                    {activeEvents.map((event, index) => (
                        <motion.div
                            key={event._id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Dot - Leaf Node */}
                            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#F9FBF9] border-4 border-[#4CAF50] z-10 mt-1 shadow-sm" />

                            {/* Content */}
                            <div className="ml-12 md:ml-0 md:w-1/2 px-6">
                                <div className="glass-panel p-6 hover:bg-white/80 transition-colors duration-300 border-l-4 border-l-[#4CAF50]/0 hover:border-l-[#4CAF50] group">
                                    <div className="flex items-center gap-2 mb-3 text-[#4CAF50] font-bold text-sm uppercase tracking-wider">
                                        <span>
                                            {new Date(event.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                        <span>-</span>
                                        <span>
                                            {new Date(event.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 text-[#1B3022] group-hover:text-[#4CAF50] transition-colors font-[family-name:var(--font-nunito)]">{event.title}</h3>
                                    <p className="text-[#1B3022]/80 leading-relaxed mb-5">{event.description}</p>

                                    {event.image && (
                                        <div className="mb-5 rounded-xl overflow-hidden h-48 w-full relative shadow-md">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={urlFor(event.image).url()}
                                                alt={event.title}
                                                className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700"
                                            />
                                        </div>
                                    )}

                                    {event.learnings && event.learnings.length > 0 && (
                                        <div className="bg-[#4CAF50]/5 p-4 rounded-xl border border-[#4CAF50]/10">
                                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#4CAF50] mb-3">
                                                Key Takeaways
                                            </h4>
                                            <ul className="space-y-2">
                                                {event.learnings.map((learning, i) => (
                                                    <li key={i} className="flex items-start text-sm text-[#1B3022]/90">
                                                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#4CAF50] mt-1.5 mr-2 flex-shrink-0" />
                                                        {learning}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Spacer for the other side */}
                            <div className="hidden md:block md:w-1/2" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
