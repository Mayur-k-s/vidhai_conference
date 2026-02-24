export default function Loading() {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-[#f0fdf4]">
            <div className="flex flex-col items-center gap-4">
                {/* Animated Green Tech Loader */}
                <div className="relative h-16 w-16">
                    <div className="absolute inset-0 animate-ping rounded-full bg-[#4CAF50] opacity-20"></div>
                    <div className="absolute inset-2 animate-pulse rounded-full border-4 border-[#4CAF50] border-t-transparent"></div>
                    <div className="absolute inset-4 animate-spin rounded-full border-4 border-[#1B3022] border-b-transparent"></div>
                </div>
                <h2 className="text-xl font-bold text-[#1B3022] animate-pulse">
                    Seeding Vidh.ai...
                </h2>
                <p className="text-sm text-[#1B3022]/60">Growing your experience</p>
            </div>
        </div>
    );
}
