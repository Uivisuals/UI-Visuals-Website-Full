import Image from "next/image";

interface FramedPhotoProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  containerClassName?: string;
  tiltClassName?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
}

export function FramedPhoto({
  src,
  alt,
  aspectClassName = "aspect-square",
  containerClassName = "",
  tiltClassName = "rotate-[5deg]",
  imageClassName = "object-cover",
  sizes = "(max-width: 1024px) 100vw, 45vw",
  priority = false,
}: FramedPhotoProps) {
  return (
    <div className={`relative w-full p-4 sm:p-6 ${containerClassName}`}>
      {/* Tilted green accent frame behind photo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-4 sm:inset-6 border border-brand-green/80 ${tiltClassName}`}
      />

      {/* Main bordered photo container */}
      <div
        className={`relative w-full overflow-hidden border border-brand-green bg-[#ebebeb] ${aspectClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={imageClassName}
        />
      </div>
    </div>
  );
}
