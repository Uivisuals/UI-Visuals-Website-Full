import { FramedPhoto } from "@/components/FramedPhoto";

export function OriginSection() {
  return (
    <section
      id="story"
      className="w-full bg-surface-light px-6 py-16 text-ink md:px-16 md:py-20"
    >
      <div className="mx-auto grid max-w-[var(--container-canvas)] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: Editorial Headline & Story Copy */}
        <div className="flex flex-col gap-10 px-0 py-4 lg:gap-16 lg:px-8 lg:py-16">
          <h2 className="font-display-editorial text-3xl font-light leading-[1.3] text-ink sm:text-4xl lg:text-[48px]">
            It started with a simple belief that{" "}
            <span className="italic text-brand-green">
              creative minds grow best together.
            </span>
          </h2>

          <p className="font-sans text-lg font-normal leading-[1.7] text-ink/70 sm:text-xl lg:text-[26px]">
            In 2019, a small group of design-curious students at Herald College
            Kathmandu, under the umbrella of Herald DevCorps, came together to
            build something that didn&apos;t yet exist on campus, a dedicated
            space where those passionate about UI/UX and graphic design could
            find like-minded people, sharpen their craft, and learn without
            limits.
          </p>
        </div>

        {/* Right: Framed 2019 Photo + Year Watermark */}
        <div className="flex flex-col items-center justify-center px-0 py-4 lg:px-8 lg:py-16">
          <FramedPhoto
            src="/images/story-origin-2019.png"
            alt="Early UI Visuals design session at Herald College Kathmandu in 2019"
            aspectClassName="aspect-square"
            containerClassName="max-w-[540px] xl:max-w-[686px]"
            tiltClassName="rotate-[5deg]"
          />

          <p
            aria-hidden="true"
            className="mt-2 select-none font-display-editorial text-7xl font-extralight leading-none tracking-[-0.05em] text-brand-green/30 sm:text-8xl lg:text-[144px]"
          >
            2019
          </p>
        </div>
      </div>
    </section>
  );
}
