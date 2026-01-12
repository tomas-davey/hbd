# Video Setup Instructions

## How to Add Your Videos

1. **Place your video files** in the `/public/videos/` folder
   - Name them: `video1.mp4`, `video2.mp4`, `video3.mp4`, etc.
   - Supported formats: MP4, WebM, OGG

2. **Update the room configuration** in `lib/rooms.ts`
   - Find the `VIDEO_ROOMS` array
   - Update the `answer` field for each video with the correct answer
   - Update the `title` and `prompt` to match your video content

3. **Example configuration:**

```typescript
const VIDEO_ROOMS = [
  {
    videoFileName: 'video1.mp4',
    title: 'The First Clue',
    prompt: 'Watch carefully. What word appears at the end?',
    answer: 'birthday',
  },
  {
    videoFileName: 'video2.mp4',
    title: 'The Second Challenge',
    prompt: 'What number is shown in the video?',
    answer: '2026',
  },
];
```

## Current Setup

The app is configured for **3 video rooms** by default. You can:
- Add more videos by adding entries to the `VIDEO_ROOMS` array
- Remove videos by deleting entries
- The final room will automatically appear after all videos are completed

## Testing

1. Start the dev server: `npm run dev`
2. Navigate to `http://localhost:3000`
3. Test each video room with the configured answers
4. The app will automatically progress through all videos in order
