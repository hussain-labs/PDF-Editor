"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ToolIcon from "@/components/tools/ToolIcon";

const CATEGORIES = [
  { id: "all", label: "All Tools" },
  { id: "edit-sign", label: "Edit & Sign" },
  { id: "organize", label: "Organize" },
  { id: "convert", label: "Convert" },
];

export default function ToolHubGrid({ tools }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTools =
    activeCategory === "all"
      ? tools
      : tools.filter((tool) => tool.category === activeCategory);

  return (
    <section id="tools" aria-labelledby="tools-grid-heading" className="py-10">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2
            id="tools-grid-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            All Browser-Based PDF Tools
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Select a tool below to launch immediately in your browser—no sign-up
            or uploads required.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter PDF tools by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-brand text-pearl-aqua-50"
                    : "border border-line bg-card text-ink-muted hover:bg-card-hover hover:text-ink"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filteredTools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-6 transition-colors hover:bg-card-hover"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-pearl-aqua-500/15 text-pearl-aqua-600 ring-1 ring-pearl-aqua-500/25 dark:text-pearl-aqua-400">
                  <ToolIcon name={tool.iconName} className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-tea-green-500/30 bg-tea-green-500/10 px-2.5 py-0.5 text-[11px] font-medium text-tea-green-700 dark:text-tea-green-300">
                  Local Only
                </span>
              </div>
              <h3 className="text-lg font-bold text-ink group-hover:text-pearl-aqua-600 dark:group-hover:text-pearl-aqua-400">
                {tool.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {tool.shortDescription}
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-pearl-aqua-600 dark:text-pearl-aqua-400">
              <span>Launch {tool.title}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

