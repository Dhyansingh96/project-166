interface ImageSlotProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Fixed image slot. The src points at an exact uploaded file name in
 * public/uploads/ — do not swap in stock or generated images.
 * Shows a neutral placeholder frame until the file is uploaded.
 */
export default function ImageSlot({ src, alt, className = '' }: ImageSlotProps) {
  return (
    <figure className={`overflow-hidden rounded-lg border border-sage-200 bg-cream-50 ${className}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        onError={(e) => {
          const img = e.currentTarget;
          if (!img.dataset.errored) {
            img.dataset.errored = '1';
            img.style.display = 'none';
            const frame = img.nextElementSibling as HTMLElement | null;
            if (frame) frame.style.display = 'flex';
          }
        }}
      />
      <div
        style={{ display: 'none' }}
        className="aspect-[4/3] w-full items-center justify-center bg-sage-50"
      ></div>
    </figure>
  );
}
