'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { markRoomComplete } from '@/lib/progress';
import type { Room } from '@/lib/rooms';

interface RoomLayoutProps {
  room: Room;
}

/**
 * RoomLayout Component
 * 
 * Reusable layout for all escape room pages.
 * Handles user input, validation, and navigation to the next room.
 */
export default function RoomLayout({ room }: RoomLayoutProps) {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsValidating(true);

    // Validate the answer
    const isCorrect = room.validate(answer);

    if (isCorrect) {
      // Mark this room as completed
      markRoomComplete(room.id);

      // Navigate to next room or completion page
      if (room.nextRoomId) {
        router.push(`/rooms/${room.nextRoomId}`);
      } else {
        // This was the final room, redirect to home which will show completion
        router.push('/');
      }
    } else {
      // Use soft failure message if available, otherwise use default
      const errorMessage = room.customData?.softFailureMessage || 'Incorrect answer. Please try again.';
      setError(errorMessage);
      setIsValidating(false);
      setAnswer(''); // Clear the input
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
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
                autoFocus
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
            💡 Take your time and think carefully
          </p>
        </div>
      </div>
    </div>
  );
}
