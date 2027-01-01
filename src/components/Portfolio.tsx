"use client";

import { useState } from "react";
import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeader from "./SectionHeader";
import { useLanguage } from "@/lib/LanguageContext";

interface PortfolioItem {
  image: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  result: string;
  link?: string;
}

interface PortfolioProps {
  data: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: PortfolioItem[];
  };
}

function ItemDetails({ item, linkLabel }: { item: PortfolioItem; linkLabel: string }) {
  const { t } = useLanguage();
  const study = [
    { label: t.ui.problem, text: item.problem },
    { label: t.ui.solution, text: item.solution },
    { label: t.ui.result, text: item.result },
  ].filter((row) => row.text);

  return (
    <div className="mt-4 text-[0.9375rem]">
      {item.link && (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${linkLabel}: ${item.title}`}
          className="link inline-block py-1.5"
        >
          {linkLabel}
        </a>
      )}
      {study.length > 0 && (
        <details className="group mt-1">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 py-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">{t.ui.viewCaseStudy}</span>
            <span className="hidden group-open:inline">{t.ui.showLess}</span>
            <svg
              className="h-3 w-3 transition-transform duration-200 group-open:rotate-45"
              viewBox="0 0 12 12"
              stroke="currentColor"
              strokeWidth="1.25"
              aria-hidden="true"
            >
              <path d="M6 0v12M0 6h12" />
            </svg>
          </summary>
          <dl className="mt-3 max-w-prose space-y-3 border-l border-[var(--accent-text)] pl-4">
            {study.map((row) => (
              <div key={row.label}>
                <dt className="font-semibold">{row.label}</dt>
                <dd className="text-[var(--text-secondary)]">{row.text}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </div>
  );
}

export default function Portfolio({ data }: PortfolioProps) {
  const [activeTab, setActiveTab] = useState<string>("All");
  const { t } = useLanguage();

  const categories = [
    { id: "All", label: t.ui.allCategories },
    { id: "Website", label: t.ui.website },
    { id: "Mobile Apps", label: t.ui.mobileApps },
    { id: "Open Source", label: t.ui.openSource },
  ];

  const apps = data.items.filter((item) => item.category === "Mobile Apps");
  const openSource = data.items.filter((item) => item.category === "Open Source");
  // Anything with a category the CMS invented still shows up here.
  const websites = data.items.filter((item) => !apps.includes(item) && !openSource.includes(item));

  const shows = (id: string, items: PortfolioItem[]) =>
    items.length > 0 && (activeTab === "All" || activeTab === id);

  return (
    <section
      id="portfolio"
      aria-label={data.sectionTitle}
      className="section-padding bg-[var(--bg-primary)]"
    >
      <div className="shell">
        <SectionHeader title={data.sectionTitle} subtitle={data.sectionSubtitle} />

        <div className="mt-10 flex gap-x-7 overflow-x-auto border-b [scrollbar-width:none] border-[var(--border-color)] lg:mt-14">
          {categories.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-11 shrink-0 cursor-pointer whitespace-nowrap border-b py-3 font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-[var(--accent-text)] text-[var(--text-primary)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-24 pt-12 lg:space-y-32 lg:pt-16">
          {shows("Website", websites) && (
            <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {websites.map((item, i) => {
                const lead = i < 2;
                return (
                  <li key={item.title} className={lead ? "lg:col-span-2" : ""}>
                    <AnimateOnScroll>
                      {item.image && (
                        <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-tertiary)]">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes={
                              lead
                                ? "(max-width: 640px) 100vw, 50vw"
                                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            }
                            className="object-cover object-top"
                          />
                        </div>
                      )}
                      <h3 className={`display mt-5 ${lead ? "display-md" : "text-xl leading-snug"}`}>
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-prose text-[0.9375rem] text-[var(--text-secondary)] text-pretty">
                        {item.description}
                      </p>
                      <ItemDetails item={item} linkLabel={t.ui.visitWebsite} />
                    </AnimateOnScroll>
                  </li>
                );
              })}
            </ul>
          )}

          {shows("Mobile Apps", apps) && (
            <div>
              <h3 className="display display-md">{t.ui.mobileApps}</h3>
              <ul className="mt-8 grid gap-x-12 gap-y-12 md:grid-cols-2">
                {apps.map((item) => (
                  <li key={item.title}>
                    <AnimateOnScroll className="flex items-start gap-5 sm:gap-7">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt=""
                          width={144}
                          height={144}
                          className="h-24 w-24 shrink-0 rounded-[22%] object-cover sm:h-32 sm:w-32"
                        />
                      )}
                      <div className="min-w-0">
                        <h4 className="display text-xl leading-snug">{item.title}</h4>
                        <p className="mt-2 text-[0.9375rem] text-[var(--text-secondary)] text-pretty">
                          {item.description}
                        </p>
                        <ItemDetails item={item} linkLabel={t.ui.getOnPlayStore} />
                      </div>
                    </AnimateOnScroll>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {shows("Open Source", openSource) && (
            <div>
              <h3 className="display display-md">{t.ui.openSource}</h3>
              <ul className="mt-8 border-b border-[var(--border-color)]">
                {openSource.map((item) => (
                  <li
                    key={item.title}
                    className="grid gap-x-10 gap-y-1 border-t border-[var(--border-color)] py-7 md:grid-cols-[4fr_5fr_3fr]"
                  >
                    <h4 className="display text-xl leading-snug">{item.title}</h4>
                    <p className="max-w-prose text-[0.9375rem] text-[var(--text-secondary)] text-pretty">
                      {item.description}
                    </p>
                    <div className="md:-mt-5">
                      <ItemDetails item={item} linkLabel={t.ui.viewRepository} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
