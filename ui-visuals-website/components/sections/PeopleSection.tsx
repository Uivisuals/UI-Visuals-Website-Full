import Image from "next/image";

interface Person {
  name: string;
  role: string;
  imageSrc?: string;
}

const DEVCORPS_HEAD: Person = {
  name: "Dipesh Shrestha",
  role: "Herald DevCorps Head",
  imageSrc: "/images/person-dipesh.png",
};

const STEERING_LEADERS: Person[] = [
  {
    name: "Anuj Pratap Singh",
    role: "Steering Leader, 2026",
    imageSrc: "/images/person-anuj.png",
  },
  {
    name: "Lasata Maharjan",
    role: "Steering Leader, 2026",
    imageSrc: "/images/person-lasata.png",
  },
];

const CIRCLE_LEADS: Person[] = [
  {
    name: "Prajwal Tamang",
    role: "Creative Lead",
    imageSrc: "/images/person-prajwal.png",
  },
  {
    name: "Reshu Maharjan",
    role: "Communications Lead",
    imageSrc: "/images/person-reshu.png",
  },
  {
    name: "Shubham Pant",
    role: "Development Lead",
    imageSrc: "/images/person-shubham.png",
  },
  {
    name: "Yash Bajracharya",
    role: "Operations Lead",
    imageSrc: "/images/person-yash.png",
  },
];

const STEERING_MEMBERS: Person[] = [
  { name: "Aarakshree Singh", role: "Steering Member" },
  { name: "Agraj Pratap Singh", role: "Steering Member" },
  { name: "Amitabha Shakya", role: "Steering Member" },
  { name: "Bibika Shrestha", role: "Steering Member" },
  { name: "Bishal Saud", role: "Steering Member" },
  { name: "Dawa Tamang", role: "Steering Member" },
];

function PersonCard({
  person,
  className = "",
  paddingClassName = "p-8",
}: {
  person: Person;
  className?: string;
  paddingClassName?: string;
}) {
  return (
    <article
      className={`flex flex-col gap-6 border border-ink/10 bg-surface-light ${paddingClassName} ${className}`}
    >
      <div className="relative flex-1 min-h-[240px] w-full overflow-hidden bg-brand-green-soft">
        {person.imageSrc && (
          <Image
            src={person.imageSrc}
            alt={person.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-top"
          />
        )}
      </div>
      <div className="flex flex-col gap-2 text-ink">
        <h3 className="font-sans text-xl font-medium tracking-[-0.03em] sm:text-[24px]">
          {person.name}
        </h3>
        <p className="font-sans text-sm font-normal tracking-[-0.02em] text-ink/70 sm:text-[16px]">
          {person.role}
        </p>
      </div>
    </article>
  );
}

export function PeopleSection() {
  return (
    <section
      id="people"
      className="w-full bg-surface-light px-6 py-16 text-ink md:px-16 md:py-20"
    >
      <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-12 lg:gap-16">
        {/* Top-Left Editorial Headline */}
        <div className="pt-4 lg:px-8 lg:pt-12">
          <h2 className="font-display-editorial text-3xl font-light leading-[1.3] text-ink sm:text-5xl lg:text-[64px]">
            None of it happened in
            <br />
            spite of our people.
            <br />
            <span className="italic text-brand-green">
              All of it happened
              <br />
              because of them.
            </span>
          </h2>
        </div>

        {/* Right-Aligned Intro Copy */}
        <div className="flex w-full justify-end lg:px-8">
          <p className="max-w-[661px] text-right font-sans text-lg font-normal leading-[1.7] text-ink/70 sm:text-xl lg:text-[26px]">
            UI Visuals is made of graphic designers, web designers,
            photographers, videographers, programmers, and storytellers. The
            diversity of what our members do and the generosity with which they
            do it is the community&apos;s greatest asset.
          </p>
        </div>

        {/* Tier 1: DevCorps Head */}
        <div className="flex justify-center">
          <PersonCard
            person={DEVCORPS_HEAD}
            className="h-[480px] w-full max-w-[475px] sm:h-[550px]"
          />
        </div>

        {/* Tier 2: Steering Leaders */}
        <div className="mx-auto grid w-full max-w-[980px] grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-16">
          {STEERING_LEADERS.map((leader) => (
            <PersonCard
              key={leader.name}
              person={leader}
              className="h-[460px] sm:h-[500px]"
            />
          ))}
        </div>

        {/* Tier 3: Circle Leads */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-12">
          {CIRCLE_LEADS.map((lead) => (
            <PersonCard
              key={lead.name}
              person={lead}
              className="h-[420px] sm:h-[450px]"
            />
          ))}
        </div>

        {/* Tier 4: Steering Members */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {STEERING_MEMBERS.map((member) => (
            <PersonCard
              key={member.name}
              person={member}
              paddingClassName="p-6"
              className="h-[360px] sm:h-[400px]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
