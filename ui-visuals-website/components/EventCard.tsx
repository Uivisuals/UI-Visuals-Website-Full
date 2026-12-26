import Image from "next/image";

interface EventCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export function EventCard({
  title,
  description,
  imageSrc,
  imageAlt,
}: EventCardProps) {
  return (
    <article className="flex h-full flex-col gap-8 border border-ink/10 bg-surface-light p-8">
      <div className="relative h-[254px] w-full shrink-0 overflow-hidden bg-[#ebebeb]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col gap-4 text-ink">
        <h3 className="font-display-editorial text-2xl font-normal leading-normal sm:text-[32px]">
          {title}
        </h3>
        <p className="font-sans text-[17px] font-normal leading-[1.7] tracking-[0.34px] text-ink/70">
          {description}
        </p>
      </div>
    </article>
  );
}
