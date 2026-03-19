import { http } from "./utils/http";
import { config } from "./config";
import { KlingSubmitRequest, KlingSubmitResponse, KlingTaskStatus, KlingPreparePayload } from "./types";

// 智能推断时长
export function inferDuration(prompt: string): string {
  const m = prompt.match(/(\d+)\s*秒/);
  if (m) return m[1];
  if (prompt.includes("10秒")) return "10";
  return "5";
}

// 智能推断比例
export function inferAspectRatio(prompt: string): string {
  if (prompt.includes("9:16") || prompt.includes("竖屏")) return "9:16";
  if (prompt.includes("1:1") || prompt.includes("方屏")) return "1:1";
  return "16:9";
}

// 构建请求体
export function buildPayload(input: KlingSubmitRequest): KlingPreparePayload {
  const body: KlingPreparePayload = {
    model_name: input.modelName || config.model,
    prompt: input.prompt,
    negative_prompt: input.negativePrompt || "",
    duration: input.duration || inferDuration(input.prompt),
    aspect_ratio: input.aspectRatio || inferAspectRatio(input.prompt),
    mode: input.mode || "pro",
    sound: input.sound !== false ? "on" : "off",  // 默认开启声音
    callback_url: input.callbackUrl || config.callbackUrl || ""
  };

  // 图生视频
  if (input.image) {
    body.image_list = [{ image_url: input.image }];
  }

  return body;
}

// 预览payload
export function preparePayload(input: KlingSubmitRequest): KlingPreparePayload {
  return buildPayload(input);
}

export async function submitTextToVideo(input: KlingSubmitRequest): Promise<KlingSubmitResponse> {
  const body = buildPayload(input);

  // 使用正确的API路径
  const res = await http.post("/v1/videos/omni-video", body);
  const data = res.data || {};

  return {
    taskId: data.data?.task_id || data.task_id || data.taskId,
    requestId: data.request_id || data.requestId,
    raw: data
  };
}

export async function getTaskStatus(taskId: string): Promise<KlingTaskStatus> {
  // 使用正确的API路径
  const res = await http.get(`/v1/videos/omni-video/${taskId}`);
  const data = res.data || {};

  return {
    taskId,
    status: data.data?.task_status || data.status || "unknown",
    progress: data.data?.progress,
    resultUrl: data.data?.task_result?.videos?.[0]?.url,
    coverUrl: data.data?.task_result?.videos?.[0]?.cover_url,
    duration: data.data?.task_result?.videos?.[0]?.duration,
    errorCode: data.code,
    errorMessage: data.message
  };
}