'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { markRoomComplete } from '@/lib/progress';
import type { Room } from '@/lib/rooms';

interface MediaRoomProps {
  room: Room;
}

/**
 * MediaRoom Component
 * 
 * Reusable component for rooms with video or audio content.
 * Displays media player and text input for answer validation.
 */
export default function MediaRoom({ room }: MediaRoomProps) {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const router = useRouter();

  const { mediaType, mediaUrl } = room.customData || {};

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsValidating(true);

    const isCorrect = room.validate(answer);

    if (isCorrect) {
      markRoomComplete(room.id);
      if (room.nextRoomId) {
        router.push(`/rooms/${room.nextRoomId}`);
      } else {
        router.push('/');
      }
    } else {
      setError('Incorrect answer. Please try again.');
      setIsValidating(false);
      setAnswer('');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6">
          {/* Room Title */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {room.title}
            </h1>
            <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          </div>

          {/* Media Player */}
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
            {mediaType === 'video' ? (
              <video
                controls
                className="w-full"
                src={mediaUrl}
              >
                Your browser does not support the video tag.
              </video>
            ) : mediaType === 'audio' ? (
              <div className="p-8">
                <audio
                  controls
                  className="w-full"
                  src={mediaUrl}
                >
                  Your browser does not support the audio tag.
                </audio>
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500">
                Media not available
              </div>
            )}
          </div>

          {/* Room Prompt */}
          <p className="text-lg text-gray-700 dark:text-gray-300 text-center">
            {room.prompt}
          </p>

          {/* Answer Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Enter your answer..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                disabled={isValidating}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isValidating || !answer.trim()}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isValidating ? 'Checking...' : 'Submit Answer'}
            </button>
          </form>

          {/* Hint */}
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            💡 Pay close attention to the {mediaType}
          </p>
        </div>
      </div>
    </div>
  );
}
