'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { markRoomComplete } from '@/lib/progress';
import type { Room } from '@/lib/rooms';

interface GridPuzzleRoomProps {
  room: Room;
}

/**
 * GridPuzzleRoom Component
 * 
 * Interactive grid-based logic puzzle.
 * Users toggle cells on/off to match a pattern.
 */
export default function GridPuzzleRoom({ room }: GridPuzzleRoomProps) {
  const { gridSize = 4 } = room.customData || {};
  
  // Initialize empty grid
  const [grid, setGrid] = useState<boolean[][]>(
    Array(gridSize).fill(null).map(() => Array(gridSize).fill(false))
  );
  const [error, setError] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const router = useRouter();

  const toggleCell = (row: number, col: number) => {
    const newGrid = grid.map((r, i) =>
      r.map((cell, j) => (i === row && j === col ? !cell : cell))
    );
    setGrid(newGrid);
    setError(''); // Clear error when user makes changes
  };

  const handleSubmit = () => {
    setError('');
    setIsValidating(true);

    const isCorrect = room.validate(grid);

    if (isCorrect) {
      markRoomComplete(room.id);
      if (room.nextRoomId) {
        router.push(`/rooms/${room.nextRoomId}`);
      } else {
        router.push('/');
      }
    } else {
      setError('Not quite right. Keep trying!');
      setIsValidating(false);
    }
  };

  const handleReset = () => {
    setGrid(Array(gridSize).fill(null).map(() => Array(gridSize).fill(false)));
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

          {/* Grid */}
          <div className="flex justify-center">
            <div className="inline-block bg-gray-200 dark:bg-gray-700 p-4 rounded-lg">
              <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}>
                {grid.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <button
                      key={`${rowIndex}-${colIndex}`}
                      onClick={() => toggleCell(rowIndex, colIndex)}
                      className={`w-16 h-16 rounded-lg transition-all duration-200 ${
                        cell
                          ? 'bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg scale-95'
                          : 'bg-white dark:bg-gray-600 hover:bg-gray-100 dark:hover:bg-gray-500'
                      }`}
                      aria-label={`Cell ${rowIndex + 1}, ${colIndex + 1}`}
                    />
                  ))
                )}
              </div>
            </div>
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
              disabled={isValidating}
              className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isValidating ? 'Checking...' : 'Check Solution'}
            </button>
          </div>

          {/* Hint */}
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            💡 Click cells to toggle them on or off
          </p>
        </div>
      </div>
    </div>
  );
}
