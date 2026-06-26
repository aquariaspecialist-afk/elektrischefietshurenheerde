import type { ImageMetadata } from "astro";

// Eagerly import every bike photo so they can be looked up by slug.
const bikeImages = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/bikes/*.{avif,webp,jpg,jpeg,png}",
  { eager: true }
);

const map: Record<string, ImageMetadata> = {};
for (const path in bikeImages) {
  const slug = path.split("/").pop()!.replace(/\.[^.]+$/, "");
  map[slug] = bikeImages[path].default;
}

export function bikeImage(slug: string): ImageMetadata | undefined {
  return map[slug];
}
