'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getNextIncompleteRoom, areAllRoomsCompleted, resetProgress } from '@/lib/progress';

/**
 * Home Page / Entry Point
 * 
 * Redirects users to the first incomplete room.
 * Shows a completion message if all rooms are done.
 */
export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check if all rooms are completed
    if (areAllRoomsCompleted()) {
      // Stay on this page to show completion message
      return;
    }

    // Get the next incomplete room
    const nextRoom = getNextIncompleteRoom();
    
    if (nextRoom) {
      // Redirect to the next incomplete room
      router.push(`/rooms/${nextRoom}`);
    }
  }, [router]);

  // If we're still here, all rooms are completed
  if (!areAllRoomsCompleted()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="text-gray-500 dark:text-gray-400">Redirecting...</div>
      </div>
    );
  }

  // Completion screen
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6 text-center">
          {/* Success Icon */}
          <div className="text-6xl">🎉</div>
          
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Congratulations!
          </h1>
          
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          
          {/* Message */}
          <p className="text-lg text-gray-700 dark:text-gray-300">
            You&apos;ve completed all the rooms in this birthday adventure!
          </p>
          
          <p className="text-gray-600 dark:text-gray-400">
            Happy Birthday! 🎂
          </p>
          
          {/* Reset Button */}
          <button
            onClick={() => {
              resetProgress();
              router.push('/');
            }}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Start Over
          </button>
        </div>
      </div>
    </div>
  );
}

