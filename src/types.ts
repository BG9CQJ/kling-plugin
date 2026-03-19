export type KlingSubmitRequest = {
  prompt: string;
  negativePrompt?: string;
  duration?: "5" | "10";
  aspectRatio?: "16:9" | "9:16" | "1:1";
  mode?: "std" | "pro";
  sound?: boolean;
  callbackUrl?: string;
  modelName?: string;
  image?: string;  // 图片URL，用于图生视频
};

export type KlingTaskStatus = {
  taskId: string;
  status: string;
  progress?: number;
  resultUrl?: string;
  coverUrl?: string;
  duration?: string;
  errorCode?: number;
  errorMessage?: string;
};

export type KlingSubmitResponse = {
  taskId: string;
  requestId?: string;
  raw?: unknown;
};

export type KlingPreparePayload = {
  model_name: string;
  prompt: string;
  negative_prompt?: string;
  duration: string;
  aspect_ratio: string;
  mode: string;
  sound: string;
  callback_url?: string;
  image_list?: Array<{ image_url: string }>;
};