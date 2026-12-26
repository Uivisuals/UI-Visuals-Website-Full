import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export interface BlogCardProps {
  category?: string;
  date: string;
  title: ReactNode;
  excerpt: string;
  imageSrc?: string;
  href?: string;
}

export function BlogCard({
  category,
  date,
  title,
  excerpt,
  imageSrc,
  href = "/blogs",
}: BlogCardProps) {
  return (
    <article className="flex h-full flex-col gap-8 border border-ink/10 bg-surface-light p-8">
      <div className="relative h-[220px] w-full shrink-0 overflow-hidden bg-brand-green-soft">
        {imageSrc && (
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        )}
        {category && (
          <span className="absolute left-3 top-3 bg-surface-light/85 px-2 py-0.5 font-sans text-[12px] font-medium tracking-[0.48px] text-ink/70 backdrop-blur-xs">
            {category}
          </span>
        )}
      </div>

      <p className="font-sans text-[16px] font-normal tracking-[-0.32px] text-ink/50">
        {date}
      </p>

      <div className="flex flex-col gap-4 text-ink">
        <h2 className="font-sans text-[24px] font-medium leading-[1.35] tracking-[-0.72px]">
          {title}
        </h2>
        <p className="font-sans text-[15px] font-normal leading-[1.6] text-ink/70">
          {excerpt}
        </p>
      </div>

      <div className="mt-auto flex justify-end pt-2">
        <Link
          href={href}
          className="border border-ink/10 px-4 py-2 font-sans text-[14px] font-medium tracking-[0.28px] text-ink/70 transition-colors hover:border-brand-green hover:text-brand-green"
        >
          Read more →
        </Link>
      </div>
    </article>
  );
}
