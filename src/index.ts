import dotenv from 'dotenv';
dotenv.config();

export * from "./client";
export * from "./types";
export * from "./tools/kling_submit";
export * from "./tools/kling_status";
export * from "./tools/kling_submit_and_wait";
export * from "./tools/kling_download";

// 导出智能推断函数
export { inferDuration, inferAspectRatio, buildPayload, preparePayload } from "./client";