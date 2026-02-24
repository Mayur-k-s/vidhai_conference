'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { client } from '@/sanity/lib/client'

interface Newsletter {
    _id: string
    title: string
    content: string
    publishedAt: string
    isBreaking: boolean
}

export default function NewsletterFeed() {
    const [news, setNews] = useState<Newsletter[]>([])

    useEffect(() => {
        // Initial fetch
        const fetchNews = async () => {
            const data = await client.fetch<Newsletter[]>(
                `*[_type == "newsletter"] | order(publishedAt desc)[0...5]`
            )
            setNews(data)
        }
        fetchNews()

        // Real-time subscription
        const subscription = client
            .listen(`*[_type == "newsletter"]`)
            .subscribe((update) => {
                if (update.result) {
                    // Add new item to the top
                    // @ts-ignore
                    setNews((prev) => [update.result, ...prev].slice(0, 5))
                }
            })

        return () => subscription.unsubscribe()
    }, [])

    return (
        <div className="w-full max-w-md mx-auto p-4 glass-card relative overflow-hidden bg-white/60">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#4CAF50] to-transparent animate-pulse" />
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-[#1B3022]">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4CAF50] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#4CAF50]"></span>
                </span>
                Live Updates
            </h3>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence initial={false}>
                    {news.map((item) => (
                        <motion.div
                            key={item._id}
                            initial={{ opacity: 0, y: -20, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className={`p-3 rounded-lg border ${item.isBreaking
                                ? 'bg-red-50 border-red-200 text-red-900'
                                : 'bg-white/60 border-[#1B3022]/10 text-[#1B3022]'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="font-semibold text-sm">{item.title}</h4>
                                <span className="text-[10px] opacity-60">
                                    {new Date(item.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                            <p className="text-xs opacity-80 line-clamp-2">{item.content}</p>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {news.length === 0 && (
                    <p className="text-center text-sm opacity-50 py-4 text-[#1B3022]">Waiting for updates...</p>
                )}
            </div>
        </div>
    )
}
