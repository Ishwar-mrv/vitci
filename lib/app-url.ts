/**
 * Resolves the URL for the Vision Learn Student App / Portal.
 *
 * Priority:
 * 1. Explicit env NEXT_PUBLIC_LEARN_URL if configured.
 * 2. On localhost / 127.0.0.1 -> http://localhost:3001
 * 3. In production -> https://learn.visionitinstitute.com
 */
export function getLearnAppUrl(): string {
  if (process.env.NEXT_PUBLIC_LEARN_URL) {
    return process.env.NEXT_PUBLIC_LEARN_URL;
  }

  if (typeof window !== "undefined") {
    const hostname = window.location.hostname;
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return "http://localhost:3001";
    }
  }

  return process.env.NODE_ENV === "production"
    ? "https://learn.visionitinstitute.com"
    : "http://localhost:3001";
}
