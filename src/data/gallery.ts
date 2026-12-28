export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

/**
 * Exact project photographs uploaded by Sharp & Shape Interiors,
 * served directly from /public/assets/aistudio/ so they bundle cleanly
 * into dist/ on Vite & Netlify builds with zero external URLs.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'work-1',
    src: '/assets/aistudio/image_2f19ecd9.png',
    alt: 'Sharp & Shape Interiors client work photograph 1',
    objectPosition: 'object-center',
  },
  {
    id: 'work-2',
    src: '/assets/aistudio/image_de4ca2a9.png',
    alt: 'Sharp & Shape Interiors client work photograph 2',
    objectPosition: 'object-center',
  },
  {
    id: 'work-3',
    src: '/assets/aistudio/image_f0da76de.png',
    alt: 'Sharp & Shape Interiors client work photograph 3',
    objectPosition: 'object-center',
  },
  {
    id: 'work-4',
    src: '/assets/aistudio/image_223015be.png',
    alt: 'Sharp & Shape Interiors client work photograph 4',
    objectPosition: 'object-[50%_40%]',
  },
  {
    id: 'work-5',
    src: '/assets/aistudio/image_a5bc4a9f.png',
    alt: 'Sharp & Shape Interiors client work photograph 5',
    objectPosition: 'object-center',
  },
];
