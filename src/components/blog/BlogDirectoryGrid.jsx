"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";

const BLOG_CATEGORIES = [
  "All Guides",
  "Tutorials",
  "Privacy & Security",
  "Productivity",
];

export default function BlogDirectoryGrid({ posts }) {
  const [activeCategory, setActiveCategory] = useState("All Guides");

  const filteredPosts =
    activeCategory === "All Guides"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  return (
    <div>
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter guides by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {BLOG_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? "bg-brand text-midnight-violet-950"
                  : "border border-line bg-card text-ink-muted hover:bg-card-hover hover:text-ink"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Article Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-6 transition-colors hover:bg-card-hover"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full border border-pearl-aqua-500/30 bg-pearl-aqua-500/10 px-2.5 py-0.5 font-semibold text-pearl-aqua-700 dark:text-pearl-aqua-300">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-ink-muted">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <h2 className="text-lg font-bold leading-snug text-ink group-hover:text-pearl-aqua-600 dark:group-hover:text-pearl-aqua-400">
                {post.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
              <span className="text-ink-muted">{post.publishedAt}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-pearl-aqua-600 dark:text-pearl-aqua-400">
                <span>Read guide</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

