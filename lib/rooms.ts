/**
 * Room Configuration - Video-Only Version
 * 
 * This file automatically creates rooms based on videos in the /public/videos folder.
 * 
 * HOW TO USE:
 * 1. Place your video files in /public/videos/
 * 2. Name them in order: video1.mp4, video2.mp4, video3.mp4, etc.
 * 3. Update the VIDEO_ROOMS array below with the answer for each video
 * 4. The app will automatically create one room per video
 * 
 * Each room shows a video and asks for an answer.
 * After the user enters the correct answer, they proceed to the next video.
 */

export type RoomType = 'text-input' | 'media' | 'video-watch' | 'final' | 'info' | 'grid-puzzle' | 'sequence' | 'choice';

export interface Room {
  id: string;
  roomType: RoomType;
  title: string;
  prompt: string;
  validate: (answer: string | any) => boolean;
  nextRoomId: string | null;
  customData?: any;
  availableAt?: string; // ISO timestamp for when this room becomes available
}

/**
 * Video Room Configuration
 * 
 * Add one entry per video file in your /public/videos folder.
 * The videoFileName should match the actual file name.
 */
/**
 * Room Configuration
 */
type RoomConfig = 
  | { type: 'video'; videoFileName: string; title: string; prompt: string; answer: string; availableAt?: string }
  | { type: 'info'; title: string; prompt: string; imageFileName?: string; availableAt?: string };

const ROOM_CONFIG: RoomConfig[] = [
  {
    type: 'video',
    videoFileName: '1.mp4',
    title: 'Room 1',
    prompt: 'Watch the video. What is the answer?',
    answer: '19', 
  },
  {
    type: 'video',
    videoFileName: '2.mp4',
    title: 'Room 2',
    prompt: 'Watch the video. What is the answer?',
    answer: 'present',
    availableAt: '2026-01-13T10:00:00Z', // 10am
  },
  {
    type: 'info',
    title: 'Present Time',
    prompt: "It's present time!",
    // No image for this one
  },
  {
    type: 'video',
    videoFileName: '4.mp4',
    title: 'Room 3',
    prompt: 'Watch the video. What is the answer?',
    answer: '273',
    availableAt: '2026-01-13T11:00:00Z', // 11am
  },
  {
    type: 'video',
    videoFileName: '5.mp4',
    title: 'Room 4',
    prompt: 'Watch the video. What is the answer?',
    answer: 'puttshack',
    availableAt: '2026-01-13T12:30:00Z', // 12:30pm
  },
  {
    type: 'info',
    title: 'Puttshack!',
    prompt: 'We are going to Puttshack (minigolf)!',
    imageFileName: 'puttshack.png',
  },
  {
    type: 'video',
    videoFileName: '3.mp4',
    title: 'Room 5',
    prompt: 'Watch the video. What is the answer?',
    answer: '16:47',
    availableAt: '2026-01-13T15:00:00Z', // 3pm
  },
  {
    type: 'video',
    videoFileName: '6.mp4',
    title: 'Room 6',
    prompt: 'Watch the video. What is the answer?',
    answer: '5917',
    availableAt: '2026-01-13T17:30:00Z', // 5:30pm
  },
  {
    type: 'info',
    title: 'Darts!',
    prompt: 'We are going to play darts!',
    imageFileName: 'darts.png',
  },
  {
    type: 'video',
    videoFileName: '7.mp4',
    title: 'Room 7',
    prompt: 'Watch the video. What is the answer?',
    answer: 'cake',
    availableAt: '2026-01-13T21:30:00Z', // 9:30pm
  },
  {
    type: 'video',
    videoFileName: '8.mp4',
    title: 'Room 8',
    prompt: 'Watch the video. What is the answer?',
    answer: '143',
    availableAt: '2026-01-13T22:00:00Z', // 10pm
  },
];

/**
 * Generate rooms from configuration
 */
export const ROOMS: Room[] = [
  // Generate rooms
  ...ROOM_CONFIG.map((config, index) => {
    const common = {
      id: `room${index + 1}`,
      nextRoomId: index < ROOM_CONFIG.length - 1 ? `room${index + 2}` : 'final',
    };

    if (config.type === 'video') {
      return {
        ...common,
        roomType: 'media' as RoomType,
        title: config.title,
        prompt: config.prompt,
        validate: (answer: string) => {
          return answer.trim().toLowerCase() === config.answer.toLowerCase();
        },
        customData: {
          mediaType: 'video',
          mediaUrl: `/videos/${config.videoFileName}`,
        },
        availableAt: config.availableAt,
      };
    } else {
      return {
        ...common,
        roomType: 'info' as RoomType,
        title: config.title,
        prompt: config.prompt,
        validate: () => true,
        customData: {
          imageUrl: config.imageFileName ? `/images/${config.imageFileName}` : undefined,
        },
        availableAt: config.availableAt,
      };
    }
  }),
  
  // Final completion room
  {
    id: 'final',
    roomType: 'final',
    title: 'Happy Birthday!',
    prompt: 'You\'ve completed all the videos!',
    validate: () => true,
    nextRoomId: null,
    customData: {
      imageUrl: '/images/race_across_world_map.png',
      // celebrationMessage: removed for immersive look
      finalText: 'true', // Flag to trigger the custom UI content
    },
  },
];

/**
 * Helper function to get a room by its ID
 */
export function getRoomById(roomId: string): Room | undefined {
  return ROOMS.find(room => room.id === roomId);
}

/**
 * Helper function to get the first room
 */
export function getFirstRoom(): Room {
  return ROOMS[0];
}

/**
 * Helper function to get all room IDs in order
 */
export function getAllRoomIds(): string[] {
  return ROOMS.map(room => room.id);
}

/**
 * Helper function to check if a room exists
 */
export function roomExists(roomId: string): boolean {
  return ROOMS.some(room => room.id === roomId);
}

/**
 * Helper function to get the index of a room (useful for checking order)
 */
export function getRoomIndex(roomId: string): number {
  return ROOMS.findIndex(room => room.id === roomId);
}
