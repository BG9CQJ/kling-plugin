import { submitTextToVideo, preparePayload } from "../client";
import { KlingPreparePayload } from "../types";

export async function kling_submit(args: {
  prompt: string;
  negativePrompt?: string;
  duration?: "5" | "10";
  aspectRatio?: "16:9" | "9:16" | "1:1";
  mode?: "std" | "pro";
  sound?: boolean;
  callbackUrl?: string;
  modelName?: string;
  image?: string;  // 图片URL，用于图生视频
}) {
  return submitTextToVideo(args);
}

// 预览payload - 同步函数
export function kling_prepare(args: {
  prompt: string;
  negativePrompt?: string;
  duration?: "5" | "10";
  aspectRatio?: "16:9" | "9:16" | "1:1";
  mode?: "std" | "pro";
  sound?: boolean;
  callbackUrl?: string;
  modelName?: string;
  image?: string;
}): KlingPreparePayload {
  return preparePayload(args);
}