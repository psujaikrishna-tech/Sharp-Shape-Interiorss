export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
}

/**
 * Automatically bundles ONLY real photographs placed in src/assets/works/.
 * Supported formats: JPG, JPEG, PNG, WebP, AVIF.
 * Zero stock URLs, zero generated images, zero fabricated project captions.
 */
const importedModules = import.meta.glob<string>(
  '../assets/works/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, import: 'default' }
);

export const GALLERY_PHOTOS: GalleryPhoto[] = Object.entries(importedModules)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([, src], index) => ({
    id: `work-${index + 1}`,
    src,
    alt: `Sharp & Shape Interiors client work photograph ${index + 1}`,
  }));
