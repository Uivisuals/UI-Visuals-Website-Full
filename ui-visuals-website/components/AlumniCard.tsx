import Image from "next/image";

export interface AlumniCardProps {
  name: string;
  role: string;
  imageSrc?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  className?: string;
}

export function AlumniCard({
  name,
  role,
  imageSrc,
  instagramUrl = "https://instagram.com",
  linkedinUrl = "https://linkedin.com",
  className = "",
}: AlumniCardProps) {
  return (
    <article
      className={`flex h-[443px] flex-col gap-8 border border-white/[0.08] bg-white/[0.02] p-6 ${className}`}
    >
      <div className="relative flex-1 w-[240px] max-w-full overflow-hidden bg-[rgba(100,255,0,0.4)]">
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={name}
            fill
            sizes="240px"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex flex-col gap-2 text-ink-inverse">
        <h2 className="font-sans text-[24px] font-medium leading-normal tracking-[-0.72px]">
          {name}
        </h2>
        <p className="font-sans text-[16px] font-normal leading-normal tracking-[-0.32px] text-ink-inverse/70">
          {role}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border-[1.5px] border-white/[0.08] px-6 py-4 font-sans text-lg font-medium leading-none tracking-[0.42px] text-ink-inverse/70 transition-colors hover:border-brand-green hover:text-ink-inverse sm:text-[21px]"
        >
          <Image
            src="/images/icon-instagram.svg"
            alt=""
            width={16}
            height={16}
            aria-hidden="true"
            className="brightness-0 invert"
          />
          Instagram
        </a>

        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border-[1.5px] border-white/[0.08] px-6 py-4 font-sans text-lg font-medium leading-none tracking-[0.42px] text-ink-inverse/70 transition-colors hover:border-brand-green hover:text-ink-inverse sm:text-[21px]"
        >
          <Image
            src="/images/icon-linkedin.svg"
            alt=""
            width={16}
            height={16}
            aria-hidden="true"
            className="brightness-0 invert"
          />
          LinkedIn
        </a>
      </div>
    </article>
  );
}
