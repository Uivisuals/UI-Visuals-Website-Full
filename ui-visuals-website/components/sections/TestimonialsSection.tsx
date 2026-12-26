import Image from "next/image";

interface QuoteItem {
  quote: string;
  name: string;
  role: string;
  avatarSrc: string;
}

const QUOTES: QuoteItem[] = [
  {
    quote:
      "“Being part of UI Visuals has enriched my college life by helping me grow through creativity, collaboration, leadership, and design. It’s more than a community. It’s a family that shapes future creators.”",
    name: "Aman Kumar Mahato",
    role: "Former Steering Leader",
    avatarSrc: "/images/quote-aman.png",
  },
  {
    quote:
      "“I grew from a member into a mentor through events like Design Xplore and winning Community of the Year. UI Visuals has shaped my skills, growth, and memories.”",
    name: "Kenab Kushal KC",
    role: "Former Steering Leader",
    avatarSrc: "/images/quote-kenab.png",
  },
  {
    quote:
      "“As the Steering Leader and Design Head of UI Visuals in 2022/23, I’m proud to have contributed to a passionate community, collaborated with talented individuals, and helped shape its future.”",
    name: "Saurav Adhikari",
    role: "Former Steering Leader",
    avatarSrc: "/images/quote-saurav.png",
  },
];

export function TestimonialsSection() {
  return (
    <section className="w-full bg-surface-dark px-6 py-16 text-ink-inverse md:px-16 md:py-20">
      <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-12 lg:gap-16">
        <div className="py-4 lg:px-8 lg:py-12">
          <h2 className="font-display-editorial text-3xl font-light leading-[1.3] text-ink-inverse sm:text-5xl lg:text-[64px]">
            The truest measure of what
            <br />
            we&apos;ve built isn&apos;t the awards.
            <br />
            It&apos;s what{" "}
            <span className="italic text-brand-green">
              our members carry with them.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 py-4 lg:grid-cols-3 lg:py-8">
          {QUOTES.map((item) => (
            <article
              key={item.name}
              className="flex min-h-[460px] flex-col justify-between gap-8 border border-white/10 bg-white/[0.02] p-8 lg:min-h-[600px]"
            >
              <div className="flex flex-col gap-8">
                <span
                  aria-hidden="true"
                  className="font-sans text-[64px] font-black leading-[40px] text-brand-green"
                >
                  “
                </span>
                <p className="font-sans text-lg font-normal italic leading-[1.7] tracking-[0.48px] text-ink-inverse/70 sm:text-xl xl:text-[24px]">
                  {item.quote}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative size-[67.5px] shrink-0 overflow-hidden rounded-full border-[1.5px] border-brand-green bg-brand-green">
                  <Image
                    src={item.avatarSrc}
                    alt={item.name}
                    fill
                    sizes="68px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="font-sans text-xl font-medium tracking-[-0.03em] text-ink-inverse sm:text-[24px]">
                    {item.name}
                  </p>
                  <p className="font-sans text-sm font-normal tracking-[-0.02em] text-ink-inverse/70 sm:text-[16px]">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
