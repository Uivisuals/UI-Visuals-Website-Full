import Image from "next/image";

const CORNER_CELLS = [
  { col: 0, row: 0, border: "border" },
  { col: 1, row: 0, border: "border" },
  { col: 0, row: 1, border: "border" },
  { col: 1, row: 1, border: "border" },
  { col: 2, row: 0, border: "border" },
  { col: 3, row: 0, border: "border" },
  { col: 0, row: 2, border: "border" },
  { col: 0, row: 3, border: "border" },
  { col: 2, row: 2, border: "border-l border-t" },
] as const;

function CornerGridPattern({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute h-[397px] w-[398px] overflow-hidden opacity-20 ${className}`}
    >
      {CORNER_CELLS.map((cell, idx) => (
        <div
          key={idx}
          className={`absolute size-[100px] border-brand-green ${cell.border}`}
          style={{
            left: `${cell.col * 100}px`,
            top: `${cell.row * 100}px`,
          }}
        />
      ))}
    </div>
  );
}

export function FollowAlongSection() {
  return (
    <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-surface-light px-6 py-24 text-ink md:px-16 md:py-32">
      {/* Corner Grid Accents (Top-Right & Bottom-Left) */}
      <CornerGridPattern className="right-0 top-0 -scale-y-100 rotate-180" />
      <CornerGridPattern className="bottom-0 left-0 -scale-y-100" />

      {/* Centered Tilted Square Outline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="size-[360px] rotate-[5deg] border border-brand-green opacity-30 sm:size-[540px] lg:size-[700px] xl:size-[778px]" />
      </div>

      {/* Centered Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-12 px-4 py-8 text-center lg:gap-16">
        <div className="flex flex-col items-center gap-8">
          <h2 className="font-display-editorial text-4xl font-light leading-[1.1] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[80px]">
            <span className="block italic text-brand-green">
              The story continues.
            </span>
            <span className="block">Follow along.</span>
          </h2>

          <p className="max-w-[712px] font-sans text-lg font-normal leading-[1.7] text-ink/70 sm:text-xl lg:text-[26px]">
            Initiatives, events, projects, and everything in between. It all
            lives on our channels.
            <br className="hidden sm:inline" /> Pull up a chair and stay in the
            story.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-[1.5px] border-ink/10 px-6 py-4 font-sans text-lg font-medium tracking-[0.42px] text-ink/70 transition-colors hover:border-brand-green hover:text-brand-green sm:text-[21px]"
          >
            <Image
              src="/images/icon-instagram.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
            />
            Instagram
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-[1.5px] border-ink/10 px-6 py-4 font-sans text-lg font-medium tracking-[0.42px] text-ink/70 transition-colors hover:border-brand-green hover:text-brand-green sm:text-[21px]"
          >
            <Image
              src="/images/icon-linkedin.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
            />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
