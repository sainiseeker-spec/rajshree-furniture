export type HeroItem = {
  src: string;
  alt: string;
  /** Set true if the image is a transparent PNG cut-out of one piece of furniture. It is then shown without a frame. */
  cutout?: boolean;
};

// The floating pieces in the first screen. Swap any `src` for your own photo.
// For the closest look to a "floating furniture" hero, use transparent PNG cut-outs and set cutout: true.
export const heroItems: Record<"center" | "left" | "right" | "farLeft" | "farRight", HeroItem> = {
  center: { src: "/images/products/modular-sofa-set.jpg", alt: "Cream and navy L-shaped sofa with a marble coffee table" },
  left: { src: "/images/products/rattan-accent-chair.jpg", alt: "Rattan accent chair with a solid wood frame" },
  right: { src: "/images/products/wardrobe-with-vanity-mirror.jpg", alt: "Tall cream wardrobe with a lit vanity mirror" },
  farLeft: { src: "/images/products/solid-wood-dining-set.jpg", alt: "Solid wood dining table with upholstered chairs" },
  farRight: { src: "/images/products/platform-bed.jpg", alt: "Low wooden platform bed" },
};

// "Made your way" section
export const finishes: { title: string; text: string; src: string; alt: string }[] = [
  { title: "Wood", text: "Warm walnut and oak tones for tables, beds and storage.", src: "/images/products/oval-dining-table-set.jpg", alt: "Oval walnut-finish dining table" },
  { title: "Fabric", text: "Soft, easy-care upholstery for sofas, chairs and headboards.", src: "/images/products/l-shaped-sofa.jpg", alt: "Beige fabric L-shaped sofa" },
  { title: "Finish", text: "Clean laminate and colour finishes for wardrobes and desks.", src: "/images/products/sliding-wardrobe-with-mirror.jpg", alt: "Two-tone sliding wardrobe" },
];

// "Ideas for every room" section
export const rooms: { label: string; src: string; alt: string }[] = [
  { label: "Bedroom", src: "/images/products/storage-bed-with-headboard.jpg", alt: "Bedroom with a storage bed and headboard shelf" },
  { label: "Living room", src: "/images/products/recliner-sofa.jpg", alt: "Living room with a grey recliner sofa" },
  { label: "Dining room", src: "/images/products/solid-wood-dining-set.jpg", alt: "Dining room with a solid wood table" },
];
