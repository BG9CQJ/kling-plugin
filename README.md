# kling-plugin

OpenClaw Kling plugin for AI video generation.

## Features
- Text-to-video & image-to-video submission
- Task status query & polling
- Submit-and-wait workflow
- Video download helper
- Smart inference (duration, aspect ratio from prompt)
- Sound control (on/off)

## Install
```bash
npm install
```

## Setup
Copy `.env.example` to `.env` and fill in credentials.

```env
KLING_BASE_URL=https://api-beijing.klingai.com
KLING_ACCESS_KEY=your_access_key
KLING_SECRET_KEY=your_secret_key
KLING_MODEL=kling-video-o1
KLING_CALLBACK_URL=
```

## Build
```bash
npm run build
```

## Usage

```typescript
import { 
  kling_submit, 
  kling_status, 
  kling_prepare,
  kling_submit_and_wait,
  kling_download 
} from "kling-plugin";
```

### Preview payload (without submitting)
```typescript
const payload = kling_prepare({
  prompt: "A cinematic shot of a futuristic city at sunset",
  sound: true  // default: true
});
console.log(payload);
```

### Submit task
```typescript
const res = await kling_submit({
  prompt: "A cinematic shot of a futuristic city at sunset",
  sound: true,
  mode: "pro",  // "std" or "pro"
  negativePrompt: "blurry, low quality"
});
console.log("Task ID:", res.taskId);
```

### Image-to-video
```typescript
const res = await kling_submit({
  prompt: "The character slowly turns around",
  image: "https://example.com/image.jpg",
  sound: true
});
```

### Check status
```typescript
const status = await kling_status({ taskId: "YOUR_TASK_ID" });
console.log("Status:", status.status);
console.log("Video URL:", status.resultUrl);
```

### Submit and wait
```typescript
const result = await kling_submit_and_wait({
  prompt: "A cinematic shot of a futuristic city at sunset",
  timeoutMs: 600000  // 10 minutes
});

if (result.timeout) {
  console.log("Timeout!");
} else {
  console.log("Video URL:", result.status.resultUrl);
}
```

### Download video
```typescript
await kling_download({
  url: "https://video-url.mp4",
  outputPath: "./video.mp4"
});
```

## Smart Inference

The plugin automatically infers parameters from prompt:

- **Duration**: Extracts from "5秒", "10秒" patterns
- **Aspect Ratio**: Detects "竖屏" → 9:16, "方屏" → 1:1

```typescript
// Prompt: "一只小狗奔跑10秒"
// Auto-inferred: duration="10", aspect_ratio="16:9"
```

## API Reference

### `kling_submit(options)`
Submit a video generation task.

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `prompt` | string | required | Video prompt |
| `image` | string | - | Image URL for image-to-video |
| `negativePrompt` | string | "" | Negative prompt |
| `duration` | "5" \| "10" | auto | Video duration |
| `aspectRatio` | "16:9" \| "9:16" \| "1:1" | auto | Aspect ratio |
| `mode` | "std" \| "pro" | "pro" | Generation mode |
| `sound` | boolean | true | Enable sound |
| `modelName` | string | config default | Model name |
| `callbackUrl` | string | config default | Callback URL |

### `kling_status(options)`
Query task status.

### `kling_prepare(options)`
Preview payload without submitting.

### `kling_submit_and_wait(options)`
Submit and wait for completion.

### `kling_download(options)`
Download video file.

## API Notes
- Base URL: `https://api-beijing.klingai.com`
- Auth: JWT HS256
- Endpoint: `/v1/videos/omni-video`

## License
MIT
```