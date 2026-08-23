/**
 * Shared between the build-time pipeline (scripts/optimize-images.mjs) and GemImage.astro,
 * so the widths that get generated and the widths that get referenced can never drift apart.
 * Plain .mjs on purpose: node runs the script directly, without a TypeScript step.
 */
export const WIDTHS = [400, 800, 1600];

/** Tuned for gem macro shots — detail matters more than the last few kilobytes. */
export const WEBP_QUALITY = 80;
export const JPEG_QUALITY = 82;

/** `/img/cs-0142-1.jpg` -> `/img/cs-0142-1` */
export const baseOf = (src) => src.replace(/\.(jpe?g|png|webp)$/i, '');

/**
 * A path that actually exists on disk after the pipeline has run. The raw paths
 * in stones.json are originals and are never deployed, so social cards and
 * JSON-LD must point at a generated width instead.
 */
export const processed = (src, width = 800) => `${baseOf(src)}-${width}.jpg`;
