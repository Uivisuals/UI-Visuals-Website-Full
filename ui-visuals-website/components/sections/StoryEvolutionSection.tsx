import { FramedPhoto } from "@/components/FramedPhoto";

export function StoryEvolutionSection() {
  return (
    <section className="relative w-full overflow-hidden bg-surface-dark px-6 py-16 text-ink-inverse md:px-16 md:py-20">
      {/* Subtle Concentric Circle Background Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-656px] top-[-340px] size-[1728px] rounded-full border-[1.5px] border-white/5"
      >
        <div className="absolute left-[208px] top-[208px] size-[1310px] rounded-full border-[1.5px] border-white/5" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[var(--container-canvas)] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: Headline + Tilted Community Photo */}
        <div className="flex flex-col gap-12 px-0 py-4 lg:gap-16 lg:px-8 lg:py-16">
          <h2 className="font-display-editorial text-4xl font-light leading-[1.1] tracking-[-0.03em] text-ink-inverse sm:text-5xl lg:text-[64px] xl:text-[80px]">
            What started as a design community became something{" "}
            <span className="italic text-brand-green">far bigger.</span>
          </h2>

          <FramedPhoto
            src="/images/story-community.png"
            alt="UI Visuals community members collaborating together"
            aspectClassName="aspect-[646/480]"
            containerClassName="max-w-[646px]"
            tiltClassName="rotate-[3.72deg] -skew-x-[2.99deg]"
          />
        </div>

        {/* Right: Narrative Copy */}
        <div className="flex flex-col justify-center gap-10 px-0 py-4 font-sans text-lg font-normal leading-[1.7] text-ink-inverse/70 sm:text-xl lg:gap-16 lg:px-8 lg:py-16 lg:text-[26px]">
          <p>
            Curiosity kept pulling the community further. Screens gave way to
            lenses, pixels to film frames, interfaces to identities, type to
            live experiences.
          </p>

          <p>
            Today, UI Visuals moves across the full breadth of the visual world
            held together by four circles:{" "}
            <span className="italic text-brand-green">
              Creative, Communications, Development, and Operations
            </span>
            . Each distinct, all indispensable, and every one of them pointed at
            the same thing.
          </p>
        </div>
      </div>
    </section>
  );
}
