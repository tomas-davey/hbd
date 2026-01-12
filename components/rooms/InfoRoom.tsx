'use client';

import { useRouter } from 'next/navigation';
import { markRoomComplete } from '@/lib/progress';
import type { Room } from '@/lib/rooms';
import Image from 'next/image';

interface InfoRoomProps {
  room: Room;
}

/**
 * InfoRoom Component
 * 
 * Reusable component for informational rooms (interstitials).
 * Displays an image, text, and a continue button.
 */
export default function InfoRoom({ room }: InfoRoomProps) {
  const router = useRouter();
  const { imageUrl } = room.customData || {};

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
      <div className="w-full max-w-2xl">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6">
          {/* Room Title */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {room.title}
            </h1>
            <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          </div>

          {/* Image */}
          {imageUrl && (
            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden relative aspect-video">
              <Image 
                src={imageUrl} 
                alt={room.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          {/* Room Prompt/Message */}
          <p className="text-xl font-medium text-gray-700 dark:text-gray-300 text-center">
            {room.prompt}
          </p>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
