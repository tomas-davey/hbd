'use client';

import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';

interface TimestampWaitingRoomProps {
  title: string;
  availableAt: string;
  onBypass?: () => void;
}

export default function TimestampWaitingRoom({ title, availableAt, onBypass }: TimestampWaitingRoomProps) {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [inputBuffer, setInputBuffer] = useState<string>('');

  useEffect(() => {
    // Secret code listener
    const handleKeyDown = (e: KeyboardEvent) => {
      setInputBuffer(prev => {
        const newBuffer = (prev + e.key).slice(-4); // Keep last 4 chars
        if (newBuffer === '1234' && onBypass) {
          onBypass();
        }
        return newBuffer;
      });
    };

    window.addEventListener('keydown', handleKeyDown);

    // Set initial time
    setCurrentTime(new Date());

    // Update time every second
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(interval);
    };
  }, [onBypass]);

  // Format the unlock time
  const unlockDate = new Date(availableAt);
  const formattedUnlockTime = format(unlockDate, 'h:mm aa'); // e.g. 10:00 AM
  
  // Format current time
  const formattedCurrentTime = currentTime ? format(currentTime, 'h:mm:ss aa') : 'Loading...';

  // Calculate time remaining (optional, but nice)
  const isAvailable = currentTime && currentTime >= unlockDate;
  
  if (isAvailable) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-6 animate-fade-in">
        <h1 className="text-3xl font-bold mb-4">{title} is Unlocked!</h1>
        <p className="text-xl mb-8">Please refresh the page to enter.</p>
        <button 
           onClick={() => window.location.reload()}
           className="px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors"
        >
            Enter Room
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-6 relative overflow-hidden">
        {/* Abstract background elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-900/20 rounded-full blur-3xl rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-900/20 rounded-full blur-3xl rounded-full"></div>

      <div className="z-10 bg-gray-900/80 backdrop-blur-md p-8 rounded-2xl border border-gray-800 shadow-2xl max-w-md w-full text-center">
        <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-red-500/10 text-red-400 text-xs font-bold uppercase tracking-widest rounded-full mb-2">
                Locked
            </span>
            <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
            <p className="text-gray-400">Available at {formattedUnlockTime}</p>
        </div>

        <div className="py-8 border-t border-b border-gray-800 my-6">
            <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">Current Time</div>
            <div className="text-4xl font-mono font-bold text-white tracking-widest">
                {formattedCurrentTime}
            </div>
        </div>

        <p className="text-sm text-gray-500 italic">
            Please wait until the appointed time.
            <br/>
            This page will update automatically.
        </p>
      </div>
    </div>
  );
}
