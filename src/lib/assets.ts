export function resolveAssetUrl(value: string | undefined) {
  if (!value) return "";
  return value.startsWith("/") ? `${import.meta.env.BASE_URL}${value.slice(1)}` : value;
}

// Bundled images with resized `<name>-<width>.webp` copies beside the original.
const PROJECT_PHOTO_WIDTHS = [640, 1000];
const PROJECT_PHOTO_PATTERN = /^\/images\/projects\/photos\/(?:ai-search|ai-translation|gmail|investing|library|midas|nodrica|social-platform|whiteboard|x-feed)-(?:stack|usecase)\.jpg$/;
const PROFILE_IMAGE_WIDTHS: Record<string, number[]> = {
  "/images/profile/general-image.png": [240, 480, 960],
  "/images/profile/portfolio-hero.png": [480, 720, 1024],
};

/**
 * Lets the browser decode an image near its displayed size instead of at full resolution.
 * Images without resized copies (for example CMS URLs) keep using their original source.
 */
export function responsiveImage(value: string | undefined, sizes: string) {
  const src = resolveAssetUrl(value);
  if (!value) return { src };

  const widths = PROFILE_IMAGE_WIDTHS[value] ?? (PROJECT_PHOTO_PATTERN.test(value) ? PROJECT_PHOTO_WIDTHS : undefined);
  if (!widths) return { src };

  const variant = (width: number) => src.replace(/\.\w+$/, `-${width}.webp`);
  // React applies attributes in order, so `src` goes last to avoid fetching it before `srcset`.
  return {
    sizes,
    srcSet: widths.map((width) => `${variant(width)} ${width}w`).join(", "),
    src: variant(widths[widths.length - 1]),
  };
}
