import fs from "node:fs";
import path from "node:path";

/**
 * Resolves the hero video URL only when a real video asset exists or is configured
 * via environment variables, avoiding 404 requests when video assets are pending.
 */
export function resolveHeroVideoSource(): string | null {
  const configured = process.env.NEXT_PUBLIC_HERO_VIDEO_URL?.trim();
  if (configured) return configured;

  const localRelative = "/videos/hero/aurel-hero.mp4";
  const localPath = path.join(process.cwd(), "public", "videos", "hero", "aurel-hero.mp4");
  if (fs.existsSync(localPath)) {
    return localRelative;
  }

  return null;
}
