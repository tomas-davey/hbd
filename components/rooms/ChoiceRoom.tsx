'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { markRoomComplete } from '@/lib/progress';
import type { Room } from '@/lib/rooms';

interface ChoiceRoomProps {
  room: Room;
}

interface Choice {
  id: string;
  label: string;
  feedback: string;
  isCorrect?: boolean;
}

/**
 * ChoiceRoom Component
 * 
 * Multiple choice room with button selection.
 * Shows feedback for wrong answers before allowing progression.
 */
export default function ChoiceRoom({ room }: ChoiceRoomProps) {
  const { choices = [] } = room.customData || {};
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const router = useRouter();

  const handleChoiceClick = (choice: Choice) => {
    setSelectedChoice(choice.id);
    setFeedback(choice.feedback);
    
    const correct = room.validate(choice.id);
    setIsCorrect(correct);

    if (correct) {
      // Wait a moment to show success feedback, then proceed
      setTimeout(() => {
        markRoomComplete(room.id);
        if (room.nextRoomId) {
          router.push(`/rooms/${room.nextRoomId}`);
        } else {
          router.push('/');
        }
      }, 1500);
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

          {/* Room Prompt */}
          <p className="text-lg text-gray-700 dark:text-gray-300 text-center">
            {room.prompt}
          </p>

          {/* Choices */}
          <div className="grid grid-cols-1 gap-3">
            {choices.map((choice: Choice) => {
              const isSelected = selectedChoice === choice.id;
              
              return (
                <button
                  key={choice.id}
                  onClick={() => handleChoiceClick(choice)}
                  disabled={isCorrect}
                  className={`p-4 rounded-lg font-medium text-left transition-all duration-200 ${
                    isSelected && isCorrect
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                      : isSelected && !isCorrect
                      ? 'bg-gradient-to-r from-orange-400 to-amber-400 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                  } ${isCorrect ? 'cursor-not-allowed opacity-75' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <span>{choice.label}</span>
                    {isSelected && (
                      <span className="text-2xl">
                        {isCorrect ? '✓' : '→'}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {feedback && (
            <div className={`border rounded-lg px-4 py-3 text-sm ${
              isCorrect
                ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400'
                : 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-400'
            }`}>
              {feedback}
            </div>
          )}

          {isCorrect && (
            <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
              Moving to next room...
            </div>
          )}

          {/* Hint */}
          {!selectedChoice && (
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              💡 Choose the answer that feels right to you
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
