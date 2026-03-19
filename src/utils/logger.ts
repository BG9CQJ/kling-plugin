export function info(message: string, ...args: unknown[]) {
  console.log(`[kling-plugin] ${message}`, ...args);
}

export function warn(message: string, ...args: unknown[]) {
  console.warn(`[kling-plugin] ${message}`, ...args);
}

export function error(message: string, ...args: unknown[]) {
  console.error(`[kling-plugin] ${message}`, ...args);
}