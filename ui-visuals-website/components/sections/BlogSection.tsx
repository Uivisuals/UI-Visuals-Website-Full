import Link from "next/link";

interface BlogPost {
  date: string;
  title: string;
  excerpt: string;
  href: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    date: "August 10, 2026",
    title:
      "Five years of leading through visuals, what we've learnt and where we're going",
    excerpt:
      "From a small circle of design-curious students in 2019 to a multi-disciplinary creative community. This is the honest story of what grew, what didn't, and what we'd do differently.",
    href: "#blog",
  },
  {
    date: "August 10, 2026",
    title: "What it was actually like to run a hackathon at 5,000 metres",
    excerpt: "The logistics, the altitude sickness, and why we'd do it again.",
    href: "#blog",
  },
  {
    date: "August 10, 2026",
    title: "Friday Blueprint: a year of one design lesson per week",
    excerpt:
      "52 posts. 52 concepts. What the series taught us about consistent creative practice.",
    href: "#blog",
  },
];

export function BlogSection() {
  return (
    <section
      id="blog"
      className="w-full bg-surface-light px-6 py-16 text-ink md:px-16 md:py-20"
    >
      <div className="mx-auto flex max-w-[var(--container-canvas)] flex-col gap-12 lg:gap-16">
        {/* Header Row + CTA */}
        <div className="flex flex-col justify-between gap-8 pt-4 md:flex-row md:items-end lg:px-8 lg:pt-12">
          <h2 className="font-display-editorial text-3xl font-light leading-[1.3] text-ink sm:text-5xl lg:text-[64px]">
            The story doesn&apos;t end here.
            <br />
            <span className="italic text-brand-green">
              It keeps being written.
            </span>
          </h2>

          <Link
            href="/blogs"
            className="inline-flex shrink-0 items-center justify-center self-start border-[1.6px] border-ink/10 bg-brand-green px-[25.6px] py-[12.8px] font-sans text-lg font-medium tracking-[0.448px] text-ink-inverse transition-opacity hover:opacity-90 md:self-auto sm:text-[22.4px]"
          >
            Explore all our blogs →
          </Link>
        </div>

        {/* 3-Column Blog Cards */}
        <div className="grid grid-cols-1 gap-8 py-4 lg:grid-cols-3 lg:py-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.title}
              className="flex min-h-[540px] flex-col gap-8 border border-ink/10 bg-surface-light p-8 lg:min-h-[600px]"
            >
              <div
                aria-hidden="true"
                className="h-[249px] w-full shrink-0 bg-brand-green-soft"
              />

              <p className="font-sans text-base font-normal tracking-[-0.32px] text-ink/50">
                {post.date}
              </p>

              <div className="flex flex-col gap-4 text-ink">
                <h3 className="font-sans text-xl font-medium leading-snug tracking-[-0.03em] sm:text-[24px]">
                  {post.title}
                </h3>
                <p className="font-sans text-base font-normal leading-relaxed tracking-[-0.32px] text-ink/70">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-auto flex justify-end pt-2">
                <Link
                  href={post.href}
                  className="border border-ink/10 px-4 py-2 font-sans text-[14px] font-medium tracking-[0.28px] text-ink/70 transition-colors hover:border-brand-green hover:text-brand-green"
                >
                  Read more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
