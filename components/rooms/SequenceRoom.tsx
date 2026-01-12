'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { markRoomComplete } from '@/lib/progress';
import type { Room } from '@/lib/rooms';

interface SequenceRoomProps {
  room: Room;
}

/**
 * SequenceRoom Component
 * 
 * Sequence ordering puzzle where users arrange items in correct order.
 * Uses click-to-select approach for simplicity.
 */
export default function SequenceRoom({ room }: SequenceRoomProps) {
  const { items = [] } = room.customData || {};
  const [selectedOrder, setSelectedOrder] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const router = useRouter();

  const handleItemClick = (item: string) => {
    if (selectedOrder.includes(item)) {
      // Remove from selection
      setSelectedOrder(selectedOrder.filter(i => i !== item));
    } else {
      // Add to selection
      setSelectedOrder([...selectedOrder, item]);
    }
    setError('');
  };

  const handleSubmit = () => {
    if (selectedOrder.length !== items.length) {
      setError('Please select all items in order.');
      return;
    }

    setError('');
    setIsValidating(true);

    const isCorrect = room.validate(selectedOrder);

    if (isCorrect) {
      markRoomComplete(room.id);
      if (room.nextRoomId) {
        router.push(`/rooms/${room.nextRoomId}`);
      } else {
        router.push('/');
      }
    } else {
      setError('Not the correct order. Try again!');
      setIsValidating(false);
    }
  };

  const handleReset = () => {
    setSelectedOrder([]);
    setError('');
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

          {/* Room Prompt */}
          <p className="text-lg text-gray-700 dark:text-gray-300 text-center">
            {room.prompt}
          </p>

          {/* Instructions */}
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            Click items in the correct order (1st, 2nd, 3rd, 4th...)
          </p>

          {/* Selected Order Display */}
          {selectedOrder.length > 0 && (
            <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
              <p className="text-sm font-semibold text-purple-900 dark:text-purple-300 mb-2">
                Your Order:
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedOrder.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-700 px-3 py-1 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200 border border-purple-300 dark:border-purple-700"
                  >
                    {index + 1}. {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Items Grid */}
          <div className="grid grid-cols-2 gap-3">
            {items.map((item: string) => {
              const isSelected = selectedOrder.includes(item);
              const orderIndex = selectedOrder.indexOf(item);
              
              return (
                <button
                  key={item}
                  onClick={() => handleItemClick(item)}
                  className={`relative p-4 rounded-lg font-medium transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-2 right-2 bg-white text-purple-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                      {orderIndex + 1}
                    </span>
                  )}
                  {item}
                </button>
              );
            })}
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm text-center">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold py-3 px-6 rounded-lg transition-all duration-200"
            >
              Reset
            </button>
            <button
              onClick={handleSubmit}
              disabled={isValidating || selectedOrder.length !== items.length}
              className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isValidating ? 'Checking...' : 'Check Order'}
            </button>
          </div>

          {/* Hint */}
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            💡 Click to select, click again to deselect
          </p>
        </div>
      </div>
    </div>
  );
}
