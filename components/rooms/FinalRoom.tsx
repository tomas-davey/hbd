'use client';

import { useRouter } from 'next/navigation';
import { resetProgress } from '@/lib/progress';
import type { Room } from '@/lib/rooms';
import Image from 'next/image';

interface FinalRoomProps {
  room: Room;
}

/**
 * FinalRoom Component
 * 
 * Completion screen for the final room.
 * Shows an image, celebration message, and custom text.
 */
export default function FinalRoom({ room }: FinalRoomProps) {
  const router = useRouter();
  const { celebrationMessage, finalText, imageUrl } = room.customData || {};

  const handleStartOver = () => {
    resetProgress();
    router.push('/');
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background Image */}
      {imageUrl && (
        <div className="absolute inset-0 z-0">
          <Image
            src={imageUrl}
            alt="Race Across The World Map"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>
      )}

      {/* Content Overlay */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <div className="max-w-4xl space-y-8 animate-fade-in-up">
          
          {/* Main Title Badge */}
          <div className="inline-block rounded-full border border-yellow-500/30 bg-black/40 px-6 py-2 backdrop-blur-md">
            <h1 className="text-sm font-bold tracking-[0.3em] text-yellow-500 uppercase">
              MISSION ACCOMPLISHED
            </h1>
          </div>

          {/* Celebration Message (if exists) */}
          {celebrationMessage && (
            <h2 className="text-3xl font-light text-white/90 md:text-4xl">
              {celebrationMessage}
            </h2>
          )}
          
          <div className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />

          {/* The Big Reveal */}
          {finalText && (
            <div className="space-y-6">
              <p className="text-lg text-white/80 font-light italic">
                Your next adventure awaits...
              </p>
              
              <div className="rounded-xl border border-white/10 bg-black/40 p-8 md:p-12 backdrop-blur-sm shadow-2xl ring-1 ring-white/5 mx-auto">
                <h3 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-600 font-serif leading-tight">
                  Race Across The World:<br />
                  <span className="text-2xl md:text-4xl block mt-2 text-white/90">The Experience</span>
                </h3>
                
                <div className="mt-6 flex items-center justify-center gap-3 text-yellow-500/80 text-sm md:text-base tracking-widest uppercase font-semibold">
                  <span>London</span>
                  <span className="text-xs">&bull;</span>
                  <span>West End</span>
                  <span className="text-xs">&bull;</span>
                  <span>For Two</span>
                </div>
                
                <p className="mt-8 text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
                  "This is the experience we are going to be doing together that I've paid for as a voucher to use with you!"
                </p>
              </div>
            </div>
          )}

          {/* Action Button */}
          <div className="pt-8">
            <button
              onClick={handleStartOver}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white/10 px-8 py-3 text-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-white/20 hover:scale-105 active:scale-95 border border-white/10"
            >
              <span className="relative z-10">Replay Memories</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
