"use client";

import { useState } from "react";
import { BlogCard } from "@/components/BlogCard";
import type { Blog, BlogCategory } from "@/lib/api";

const FILTER_OPTIONS: ("All posts" | BlogCategory)[] = [
  "All posts",
  "Community",
  "Design",
  "Events",
  "Alumni",
];

interface BlogsDirectoryProps {
  posts: Blog[];
}

export function BlogsDirectory({ posts }: BlogsDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<"All posts" | BlogCategory>(
    "All posts"
  );

  const visiblePosts =
    activeFilter === "All posts"
      ? posts
      : posts.filter((post) => post.category === activeFilter);

  return (
    <>
      {/* Filter Pills */}
      <div className="w-full border-b border-ink/10 bg-surface-light px-6 py-8 md:px-16">
        <div
          role="tablist"
          aria-label="Filter blog posts by category"
          className="mx-auto flex max-w-[var(--container-canvas)] flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`cursor-pointer rounded-full border px-[18px] py-[9px] font-sans text-[14px] font-medium tracking-[0.28px] transition-colors ${
                  isActive
                    ? "border-transparent bg-surface-dark text-ink-inverse"
                    : "border-ink/10 bg-surface-light text-ink/70 hover:border-brand-green hover:text-brand-green"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Blog Grid */}
      <section className="w-full bg-surface-light px-6 py-16 md:px-16">
        {visiblePosts.length === 0 ? (
          <p className="mx-auto max-w-[var(--container-canvas)] font-sans text-[16px] text-ink/60">
            No posts found in this category yet.
          </p>
        ) : (
          <div className="mx-auto grid max-w-[var(--container-canvas)] grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <BlogCard
                key={post.id}
                category={post.category}
                date={post.date}
                imageSrc={post.imageSrc}
                title={
                  post.id === "inside-kalakram" ? (
                    <>
                      Inside{" "}
                      <span className="font-display-editorial font-normal">
                        कलाक्रम
                      </span>
                      : building a festival around Nepali visual culture
                    </>
                  ) : (
                    post.cardTitle
                  )
                }
                excerpt={post.excerpt}
                href={`/blog/${post.id}`}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
