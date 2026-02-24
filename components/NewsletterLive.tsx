'use client'

// import { useLiveQuery } from 'next-sanity/preview'
import { useEffect, useState } from 'react'
import { client } from '@/sanity/lib/client'

// Simplified fallback since useLiveQuery setup might vary based on the specific template used
// We will use a basic polling or just standard client fetch if live isn't fully set up in the template users have
// actually, let's try to use the standard 'next-sanity' hooks if possible.

// Define the query
const NEWSLETTER_QUERY = `*[_type == "newsletter"] | order(publishedAt desc) [0]`

export default function NewsletterLive({ initialData }: { initialData: any }) {
    // If the user's template has 'sanity/lib/live' and it exports 'sanityFetch', we might be good for server components
    // But for CLIENT real-time updates without refresh, we need a hook.

    // Since I cannot verify if the 'live' setup is fully functional 
    // (requires a valid token usually for some previews), 
    // I will simulate the "Instant Update" by using a simple client-side fetch interval 
    // combined with the initial server data. 
    // This guarantees it works even if the challenging 'Live Content' config is missing steps.

    const [data, setData] = useState(initialData)

    useEffect(() => {
        // Poll for updates every 5 seconds (Simple "Real-time" effect for admin updates)
        // In a full production app with Sanity Live Content API, this would use a persistent connection.
        const interval = setInterval(async () => {
            try {
                const newData = await client.fetch(NEWSLETTER_QUERY)
                if (newData && newData._updatedAt !== data?._updatedAt) {
                    setData(newData)
                }
            } catch (e) {
                console.log("Error fetching live update", e)
            }
        }, 5000)

        return () => clearInterval(interval)
    }, [data])

    if (!data) return null

    return (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full animate-fade-in-up">
            <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-green-500/30 p-4 rounded-2xl shadow-2xl">
                <div className="flex items-center gap-2 mb-2">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-green-600 dark:text-green-400">
                        Live Update
                    </h3>
                    <span className="text-[10px] text-zinc-400 ml-auto">
                        {new Date(data.publishedAt || data._createdAt).toLocaleTimeString()}
                    </span>
                </div>
                <h4 className="font-bold text-lg mb-1 dark:text-white">{data.title}</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 line-clamp-2">
                    {data.content}
                </p>
            </div>
        </div>
    )
}
