"use client";

import { useState } from "react";
import { FramedPhoto } from "@/components/FramedPhoto";

interface MilestoneItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const MILESTONES: MilestoneItem[] = [
  {
    id: "community-of-the-year-2023",
    title: "— Community of the Year, 2023",
    description:
      "Recognised as the standout student community at Herald College Kathmandu, a testament to years of consistent creative work and genuine, lasting impact on campus life.",
    imageSrc: "/images/milestone-2023.png",
    imageAlt:
      "UI Visuals receiving Community of the Year 2023 at Herald DevFest",
  },
  {
    id: "unofficial-world-record-2022",
    title: "— Unofficial World Record, 2022",
    description:
      "Set an unofficial world record by hosting a creative hackathon at high altitude, proving that constraints and ambition can turn a bold student idea into an unforgettable milestone.",
    imageSrc: "/images/hero-bg.png",
    imageAlt:
      "UI Visuals members at the 2022 high-altitude hackathon milestone",
  },
  {
    id: "winning-idea-2021",
    title: "— Winning Idea, 2021",
    description:
      "Awarded Winning Idea for pitching a fresh, design-led community initiative — laying the groundwork for the workshops, competitions, and festivals UI Visuals became known for.",
    imageSrc: "/images/collage-center.png",
    imageAlt: "UI Visuals community members celebrating the 2021 Winning Idea",
  },
];

export function MilestonesSection() {
  const [activeId, setActiveId] = useState<string>(MILESTONES[0].id);
  const activeMilestone =
    MILESTONES.find((item) => item.id === activeId) ?? MILESTONES[0];

  return (
    <section className="w-full bg-surface-light px-6 py-16 text-ink md:px-16 md:py-20">
      <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-12 lg:gap-16">
        {/* Top-Right Editorial Callout */}
        <div className="ml-auto max-w-3xl pt-4 lg:pr-8 lg:pt-16">
          <h2 className="text-right font-display-editorial text-2xl font-light leading-[1.3] text-ink sm:text-3xl lg:text-[40px]">
            Initiatives like these and many more over the years, didn&apos;t go
            unnoticed. They earned us recognition that felt less like a prize
            and{" "}
            <span className="italic text-brand-green">more like a mirror.</span>
          </h2>
        </div>

        {/* Interactive Milestones List + Framed Photo */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-10 px-0 py-4 lg:col-span-5 lg:gap-14 lg:px-8 lg:py-16">
            {MILESTONES.map((milestone) => {
              const isActive = milestone.id === activeMilestone.id;

              return (
                <div key={milestone.id} className="flex flex-col">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveId(milestone.id)}
                    className={`cursor-pointer text-left font-sans transition-all duration-300 ${
                      isActive
                        ? "text-2xl font-medium leading-[1.5] text-ink sm:text-3xl xl:text-[44px]"
                        : "text-xl font-normal leading-[1.7] text-ink/30 hover:text-ink/60 sm:text-2xl xl:text-[32px]"
                    }`}
                  >
                    {milestone.title}
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isActive
                        ? "mt-6 grid-rows-[1fr] opacity-100"
                        : "mt-0 grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pl-6 font-sans text-lg font-normal leading-[1.7] text-ink/70 sm:pl-10 sm:text-xl xl:text-[24px]">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="px-0 py-4 lg:col-span-7 lg:px-8 lg:py-16">
            <FramedPhoto
              key={activeMilestone.id}
              src={activeMilestone.imageSrc}
              alt={activeMilestone.imageAlt}
              aspectClassName="aspect-[835/480]"
              tiltClassName="rotate-[5deg]"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
