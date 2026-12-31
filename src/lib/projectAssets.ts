import fs from "node:fs";
import path from "node:path";

/**
 * Checks at build/SSR time whether a static asset under `public/` exists on disk.
 * Prevents broken image tags or 404 console errors while awaiting user-provided assets.
 */
export function hasPublicAsset(publicSrc: string): boolean {
  if (!publicSrc || !publicSrc.startsWith("/")) return false;
  const relativePath = publicSrc.slice(1).replace(/\//g, path.sep);
  const fullPath = path.join(process.cwd(), "public", relativePath);
  return fs.existsSync(fullPath);
}
