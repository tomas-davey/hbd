/**
 * Progress Tracking Utilities
 * 
 * Manages user progress through the escape room experience using localStorage.
 * Tracks which rooms have been completed and controls access to rooms.
 */

import { getAllRoomIds, getRoomIndex, getFirstRoom } from './rooms';

const STORAGE_KEY = 'escape_room_progress';

/**
 * Get the list of completed room IDs from localStorage
 */
export function getCompletedRooms(): string[] {
  if (typeof window === 'undefined') {
    return []; // Server-side rendering
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading progress from localStorage:', error);
    return [];
  }
}

/**
 * Mark a room as completed
 */
export function markRoomComplete(roomId: string): void {
  if (typeof window === 'undefined') {
    return; // Server-side rendering
  }

  try {
    const completed = getCompletedRooms();
    
    // Only add if not already completed
    if (!completed.includes(roomId)) {
      completed.push(roomId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    }
  } catch (error) {
    console.error('Error saving progress to localStorage:', error);
  }
}

/**
 * Check if a specific room is completed
 */
export function isRoomCompleted(roomId: string): boolean {
  return getCompletedRooms().includes(roomId);
}

/**
 * Check if a user can access a specific room
 * A room is accessible if all previous rooms have been completed
 */
export function isRoomAccessible(roomId: string): boolean {
  const allRoomIds = getAllRoomIds();
  const roomIndex = getRoomIndex(roomId);
  
  // Room doesn't exist
  if (roomIndex === -1) {
    return false;
  }
  
  // First room is always accessible
  if (roomIndex === 0) {
    return true;
  }
  
  // Check if all previous rooms are completed
  const completed = getCompletedRooms();
  const previousRooms = allRoomIds.slice(0, roomIndex);
  
  return previousRooms.every(prevRoomId => completed.includes(prevRoomId));
}

/**
 * Get the first incomplete room
 * Returns null if all rooms are completed
 */
export function getNextIncompleteRoom(): string | null {
  const allRoomIds = getAllRoomIds();
  const completed = getCompletedRooms();
  
  // Find the first room that's not completed
  const nextRoom = allRoomIds.find(roomId => !completed.includes(roomId));
  
  return nextRoom || null;
}

/**
 * Check if all rooms are completed
 */
export function areAllRoomsCompleted(): boolean {
  const allRoomIds = getAllRoomIds();
  const completed = getCompletedRooms();
  
  return allRoomIds.length > 0 && allRoomIds.every(roomId => completed.includes(roomId));
}

/**
 * Reset all progress (useful for testing or starting over)
 */
export function resetProgress(): void {
  if (typeof window === 'undefined') {
    return;
  }
  
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error resetting progress:', error);
  }
}
