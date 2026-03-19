---
name: kling-plugin
description: Kling AI video generation plugin with JWT auth, smart inference, and full API support. Supports text-to-video, image-to-video, task polling, and video download.
---

# kling-plugin

OpenClaw plugin for Kling AI video generation.

## Features
- Text-to-video & image-to-video submission
- Task status query & polling
- Submit-and-wait workflow
- Video download helper
- Smart inference (duration, aspect ratio from prompt)
- Sound control (on/off)

## Installation

```bash
npm install kling-plugin
```

## Configuration

Create `.env` file:
```
KLING_BASE_URL=https://api-beijing.klingai.com
KLING_ACCESS_KEY=your_access_key
KLING_SECRET_KEY=your_secret_key
KLING_MODEL=kling-video-o1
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

### Submit task
```typescript
const res = await kling_submit({
  prompt: "A cinematic shot of a futuristic city at sunset",
  sound: true,
  mode: "pro"
});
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
```

## API Reference

| Function | Description |
|----------|-------------|
| `kling_submit` | Submit video generation task |
| `kling_status` | Query task status |
| `kling_prepare` | Preview payload without submitting |
| `kling_submit_and_wait` | Submit and wait for completion |
| `kling_download` | Download video file |

## Parameters

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `prompt` | string | required | Video prompt |
| `image` | string | - | Image URL for image-to-video |
| `negativePrompt` | string | "" | Negative prompt |
| `duration` | "5" \| "10" | auto | Video duration |
| `aspectRatio` | "16:9" \| "9:16" \| "1:1" | auto | Aspect ratio |
| `mode` | "std" \| "pro" | "pro" | Generation mode |
| `sound` | boolean | true | Enable sound |

## License
MIT