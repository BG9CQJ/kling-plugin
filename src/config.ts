import dotenv from "dotenv";

dotenv.config();

export const config = {
  baseUrl: process.env.KLING_BASE_URL || "https://api-beijing.klingai.com",
  accessKey: process.env.KLING_ACCESS_KEY || "",
  secretKey: process.env.KLING_SECRET_KEY || "",
  model: process.env.KLING_MODEL || "kling-video-o1",
  callbackUrl: process.env.KLING_CALLBACK_URL || ""
};

export function validateConfig() {
  if (!config.accessKey) throw new Error("KLING_ACCESS_KEY is missing");
  if (!config.secretKey) throw new Error("KLING_SECRET_KEY is missing");
}