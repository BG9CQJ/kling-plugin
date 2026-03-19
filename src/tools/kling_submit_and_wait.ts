import { kling_submit } from "./kling_submit";
import { kling_status } from "./kling_status";

export async function kling_submit_and_wait(args: {
  prompt: string;
  negativePrompt?: string;
  duration?: "5" | "10";
  aspectRatio?: "16:9" | "9:16" | "1:1";
  timeoutMs?: number;
}) {
  const submitted = await kling_submit(args);
  const taskId = submitted.taskId;
  const timeoutMs = args.timeoutMs || 10 * 60 * 1000;
  const started = Date.now();

  while (Date.now() - started < timeoutMs) {
    const status = await kling_status({ taskId });
    if (["succeeded", "failed", "completed", "done"].includes(status.status)) {
      return { submitted, status };
    }
    await new Promise((r) => setTimeout(r, 5000));
  }

  return { submitted, timeout: true };
}