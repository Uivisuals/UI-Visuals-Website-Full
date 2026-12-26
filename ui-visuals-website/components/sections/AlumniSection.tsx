import { FramedPhoto } from "@/components/FramedPhoto";

interface Alum {
  tenure: string;
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
  links: { label: string; href: string }[];
}

const ALUMNI: Alum[] = [
  {
    tenure: "Led UI Visuals · 2025 – 2026",
    name: "Kritish Dhakal",
    role: "Graphics Designer · BigBrackets",
    bio: "Kritish served as a steering leader of UI Visuals from 2025 to 2026, helping shape the community’s direction and strengthen its creative vision. He also served as a community advisor from 2026 to 2027. Today, he is a graphic designer at BigBrackets.",
    imageSrc: "/images/alum-kritish.png",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Behance", href: "https://behance.net" },
    ],
  },
  {
    tenure: "Led UI Visuals · 2025 – 2026",
    name: "Kritish Dhakal",
    role: "Graphics Designer · BigBrackets",
    bio: "Kritish served as a steering leader of UI Visuals from 2025 to 2026, helping shape the community’s direction and strengthen its creative vision. He also served as a community advisor from 2026 to 2027. Today, he is a graphic designer at BigBrackets.",
    imageSrc: "/images/alum-second.png",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Behance", href: "https://behance.net" },
    ],
  },
];

export function AlumniSection() {
  return (
    <section
      id="alumni"
      className="w-full overflow-hidden bg-surface-dark px-6 py-16 text-ink-inverse md:px-16 md:py-20"
    >
      <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-12 lg:gap-16">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-8 pt-4 md:flex-row md:items-end lg:px-8 lg:pt-12">
          <h2 className="font-display-editorial text-3xl font-light leading-[1.3] text-ink-inverse sm:text-5xl lg:text-[64px]">
            They built this community.
            <br />
            Now they&apos;re{" "}
            <span className="italic text-brand-green">
              building the industry.
            </span>
          </h2>
        </div>

        {/* Alumni Spotlight Cards */}
        <div className="grid grid-cols-1 gap-8 py-4 xl:grid-cols-2 xl:gap-16 xl:py-8">
          {ALUMNI.map((alum, idx) => (
            <article
              key={`${alum.name}-${idx}`}
              className="flex flex-col items-start gap-8 border border-white/10 bg-white/[0.02] p-8 sm:p-12 lg:flex-row lg:items-center lg:gap-12"
            >
              <FramedPhoto
                src={alum.imageSrc}
                alt={alum.name}
                aspectClassName="aspect-square"
                containerClassName="max-w-[320px] shrink-0 lg:w-[320px]"
                tiltClassName="rotate-[5deg]"
                sizes="(max-width: 1024px) 100vw, 320px"
              />

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3 leading-[1.3]">
                  <p className="font-sans text-xs font-semibold tracking-[-0.24px] text-white/30">
                    {alum.tenure}
                  </p>
                  <h3 className="font-display-editorial text-3xl font-extralight text-ink-inverse sm:text-[42px] xl:text-[48px]">
                    {alum.name}
                  </h3>
                  <p className="font-sans text-base font-medium tracking-[-0.36px] text-brand-green sm:text-[18px]">
                    {alum.role}
                  </p>
                </div>

                <p className="font-sans text-base font-normal leading-[1.7] tracking-[0.4px] text-white/45 sm:text-[18px]">
                  {alum.bio}
                </p>

                <div className="flex flex-wrap gap-3">
                  {alum.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-white/12 px-4 py-2 font-sans text-[14px] font-medium tracking-[0.28px] text-white/50 transition-colors hover:border-brand-green hover:text-ink-inverse"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
