'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import RoomLayout from '@/components/RoomLayout';
import MediaRoom from '@/components/rooms/MediaRoom';
import GridPuzzleRoom from '@/components/rooms/GridPuzzleRoom';
import SequenceRoom from '@/components/rooms/SequenceRoom';
import ChoiceRoom from '@/components/rooms/ChoiceRoom';
import VideoWatchRoom from '@/components/rooms/VideoWatchRoom';
import FinalRoom from '@/components/rooms/FinalRoom';
import InfoRoom from '@/components/rooms/InfoRoom';
import TimestampWaitingRoom from '@/components/TimestampWaitingRoom';
import { getRoomById, roomExists } from '@/lib/rooms';
import { isRoomAccessible, getNextIncompleteRoom } from '@/lib/progress';

interface RoomPageProps {
  params: Promise<{
    roomId: string;
  }>;
}

/**
 * Dynamic Room Page
 * 
 * Handles rendering of individual room pages.
 * Validates room existence and access permissions.
 * Redirects if user tries to skip ahead.
 * Renders appropriate component based on room type.
 */
export default function RoomPage({ params }: RoomPageProps) {
  const router = useRouter();
  const { roomId } = use(params);
  const [isBypassed, setIsBypassed] = useState(false);

  useEffect(() => {
    // Check if room exists
    if (!roomExists(roomId)) {
      notFound();
      return;
    }

    // Check if user has access to this room
    if (!isRoomAccessible(roomId)) {
      // Redirect to the next incomplete room
      const nextRoom = getNextIncompleteRoom();
      if (nextRoom) {
        router.push(`/rooms/${nextRoom}`);
      } else {
        // All rooms completed, go to home
        router.push('/');
      }
    }
  }, [roomId, router]);

  // Get the room data
  const room = getRoomById(roomId);

  // This shouldn't happen due to the check above, but TypeScript needs it
  if (!room) {
    notFound();
    return null;
  }

  // Check access again (for TypeScript)
  if (!isRoomAccessible(roomId)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-gray-500">Redirecting...</div>
      </div>
    );
  }

  // Check if room is available based on time
  if (room.availableAt && !isBypassed) {
    const availableDate = new Date(room.availableAt);
    const now = new Date();
    
    if (now < availableDate) {
      return (
        <TimestampWaitingRoom 
          title={room.title} 
          availableAt={room.availableAt} 
          onBypass={() => setIsBypassed(true)}
        />
      );
    }
  }

  // Render appropriate component based on room type
  switch (room.roomType) {
    case 'media':
      return <MediaRoom room={room} />;
    case 'grid-puzzle':
      return <GridPuzzleRoom room={room} />;
    case 'sequence':
      return <SequenceRoom room={room} />;
    case 'choice':
      return <ChoiceRoom room={room} />;
    case 'video-watch':
      return <VideoWatchRoom room={room} />;
    case 'final':
      return <FinalRoom room={room} />;
    case 'info':
      return <InfoRoom room={room} />;
    case 'text-input':
    default:
      return <RoomLayout room={room} />;
  }
}

