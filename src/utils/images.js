// Helpers for responsive <Image> usage.

/**
 * Candidate widths for an image's srcset, never larger than the source file
 * (no upscaling). The largest width is the source's own width, capped at the
 * biggest candidate.
 */
export function fitWidths(img, candidates) {
    const max = candidates[candidates.length - 1];
    const top = Math.min(img.width, max);
    return [...new Set([...candidates.filter((w) => w < top), top])];
}

/**
 * Width (in CSS px) an `object-fit: cover` image really needs when it is shown
 * in a box that is `boxH` px tall: if the photo is wider than the box, it is
 * scaled to the box height, so it needs more pixels than the box width alone.
 */
export function coverWidth(img, boxH) {
    return Math.round(boxH * (img.width / img.height));
}
