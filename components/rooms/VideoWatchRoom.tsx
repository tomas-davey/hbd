'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { markRoomComplete } from '@/lib/progress';
import type { Room } from '@/lib/rooms';

interface VideoWatchRoomProps {
  room: Room;
}

/**
 * VideoWatchRoom Component
 * 
 * Displays a video that must be watched.
 * Continue button appears only after video has been fully watched.
 */
export default function VideoWatchRoom({ room }: VideoWatchRoomProps) {
  const [hasWatched, setHasWatched] = useState(false);
  const [showContinue, setShowContinue] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const router = useRouter();
  const { videoUrl } = room.customData || {};

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      // Check if video is near the end (within 1 second)
      if (video.duration - video.currentTime < 1) {
        setHasWatched(true);
        setShowContinue(true);
      }
    };

    const handleEnded = () => {
      setHasWatched(true);
      setShowContinue(true);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  const handleContinue = () => {
    markRoomComplete(room.id);
    if (room.nextRoomId) {
      router.push(`/rooms/${room.nextRoomId}`);
    } else {
      router.push('/');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-3xl">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6">
          {/* Room Title */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {room.title}
            </h1>
            <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          </div>

          {/* Room Prompt */}
          <p className="text-lg text-gray-700 dark:text-gray-300 text-center">
            {room.prompt}
          </p>

          {/* Video Player */}
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
            <video
              ref={videoRef}
              controls
              className="w-full"
              src={videoUrl}
            >
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Continue Button (appears after watching) */}
          {showContinue ? (
            <button
              onClick={handleContinue}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl animate-pulse"
            >
              Continue →
            </button>
          ) : (
            <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
              {hasWatched ? 'Loading...' : '📺 Watch the video to continue'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
