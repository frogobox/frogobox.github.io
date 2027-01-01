"use client";

import { useState } from "react";
import Icon from "./Icon";
import Illustration from "./Illustration";
import SectionHeader from "./SectionHeader";
import { useLanguage } from "@/lib/LanguageContext";

interface TestimonialsProps {
  data: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: {
      name: string;
      role: string;
      message: string;
      avatar: string;
    }[];
  };
}

export default function Testimonials({ data }: TestimonialsProps) {
  const [index, setIndex] = useState(0);
  const { language } = useLanguage();
  const total = data.items.length;
  const step = (by: number) => setIndex((i) => (i + by + total) % total);

  const arrow =
    "flex h-12 w-12 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--border-strong)] transition-colors hover:border-[var(--accent-text)] hover:text-[var(--accent-text)]";

  return (
    <section
      id="testimonials"
      aria-label={data.sectionTitle}
      className="section-padding bg-[var(--bg-secondary)]"
    >
      <div className="shell">
        <SectionHeader title={data.sectionTitle} subtitle={data.sectionSubtitle} />

        <div className="mt-14 grid items-center gap-x-12 gap-y-10 lg:mt-20 lg:grid-cols-[1fr_20rem]">
          {/* Every quote shares one grid cell, so the section keeps its height while paging. */}
          <div className="grid" aria-live="polite">
            {data.items.map((item, i) => (
              <figure
                key={i}
                className={`col-start-1 row-start-1 transition-opacity duration-500 ${
                  i === index ? "opacity-100" : "invisible opacity-0"
                }`}
              >
                <blockquote className="max-w-[46rem] text-xl font-light leading-[1.5] text-pretty sm:text-[1.75rem] sm:leading-[1.45]">
                  &ldquo;{item.message}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <span className="block font-semibold">{item.name}</span>
                  <span className="text-[var(--text-secondary)]">{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <Illustration name="testimonials" className="w-full max-w-44 max-lg:order-first lg:max-w-72 lg:justify-self-end" />
        </div>

        {total > 1 && (
          <div className="mt-10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              className={arrow}
              aria-label={language === "en" ? "Previous testimonial" : "Testimoni sebelumnya"}
            >
              <Icon name="arrowRight" className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className={arrow}
              aria-label={language === "en" ? "Next testimonial" : "Testimoni berikutnya"}
            >
              <Icon name="arrowRight" className="h-5 w-5" />
            </button>
            <span className="ml-3 tabular-nums text-[var(--text-secondary)]">
              {index + 1} / {total}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
