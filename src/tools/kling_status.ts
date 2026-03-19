import { getTaskStatus } from "../client";

export async function kling_status(args: { taskId: string }) {
  return getTaskStatus(args.taskId);
}