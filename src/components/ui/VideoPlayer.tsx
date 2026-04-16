// → src/components/ui/VideoPlayer.tsx
'use client'

import { useState } from 'react'
import type { StepVideo } from '@/lib/types'

interface VideoPlayerProps {
    video: StepVideo
    compact?: boolean
    onWatched?: () => void
}

export default function VideoPlayer({ video, compact = false, onWatched }: VideoPlayerProps) {
    const [playing, setPlaying] = useState(false)
    const [watched, setWatched] = useState(false)

    const handlePlay = () => {
        setPlaying(true)
        setTimeout(() => { setWatched(true); onWatched?.() }, 2000)
    }

    if (compact) {
        return (
            <div className="mb-3">
                <div className={`flex items-center gap-3 px-3 py-2 border ${watched ? 'bg-[#f0faf9] border-teal' : 'bg-light border-border'}`}>
                    <button
                        onClick={handlePlay}
                        className={`w-7 h-7 flex items-center justify-center flex-shrink-0 transition-colors ${playing ? 'bg-teal' : 'bg-navy'}`}
                    >
                        {playing
                            ? <span className="block w-2 h-2 border-2 border-white rounded-sm" />
                            : <span className="block w-0 h-0 border-t-[5px] border-b-[5px] border-l-[8px] border-t-transparent border-b-transparent border-l-white ml-0.5" />
                        }
                    </button>
                    <div className="flex-1 min-w-0">
                        <div className="font-serif text-sm text-ink leading-snug mb-0.5 truncate">{video.title}</div>
                        <div className={`font-mono text-[9px] tracking-[0.05em] ${watched ? 'text-teal' : 'text-ink3'}`}>
                            {video.id} · {video.duration}{watched ? ' · Watched' : ''}
                        </div>
                    </div>
                    {watched && <span className="font-mono text-[10px] text-teal font-semibold">✓</span>}
                </div>
            </div>
        )
    }

    return (
        <div className="mb-7">
            <div
                className="relative bg-[#0a1520] cursor-pointer overflow-hidden"
                style={{ aspectRatio: '16/9' }}
                onClick={handlePlay}
            >
                {/* Grid texture */}
                <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 40px)' }} />
                <div className="absolute top-3 left-4 font-mono text-[9px] text-white/20 tracking-widest">{video.id}</div>
                <div className="absolute bottom-3 right-3 font-mono text-[9.5px] text-white/50 bg-black/50 px-1.5 py-0.5">{video.duration}</div>

                {playing ? (
                    <div className="flex flex-col items-center justify-center h-full">
                        <div className="flex gap-1.5 mb-3">
                            {[0, 1, 2, 3, 4].map(i => (
                                <div key={i} className="w-0.5 bg-teal" style={{ height: 20 + Math.sin(i) * 10 }} />
                            ))}
                        </div>
                        <div className="font-mono text-[10px] text-white/40 tracking-widest">Playing</div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full">
                        <div className="w-13 h-13 border-2 border-white/30 rounded-full flex items-center justify-center mb-2.5">
                            <span className="block w-0 h-0 border-t-[10px] border-b-[10px] border-l-[16px] border-t-transparent border-b-transparent border-l-white/70 ml-1" />
                        </div>
                        <div className="font-serif text-sm text-white/50">Click to play</div>
                    </div>
                )}

                {watched && (
                    <div className="absolute top-3 right-3 bg-teal px-2 py-0.5 font-mono text-[9px] text-white tracking-widest">WATCHED</div>
                )}
            </div>

            <div className="bg-bg border border-border border-t-0 px-3.5 py-2.5 flex items-center gap-3.5">
                <div className="flex-1">
                    <div className="font-serif text-sm text-ink font-semibold mb-0.5">{video.title}</div>
                    <div className="font-mono text-[9px] text-ink3 tracking-[0.05em]">
                        {video.id}{video.trnCode ? ` · ${video.trnCode}` : ''} · {video.duration}
                    </div>
                </div>
                {watched && <span className="font-mono text-[9.5px] text-teal uppercase tracking-widest">✓ Watched</span>}
            </div>
        </div>
    )
}