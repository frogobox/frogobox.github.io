"use client";

import { useState } from "react";
import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";
import Illustration from "./Illustration";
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

function SiteCard({ item, lead = false }: { item: PortfolioItem; lead?: boolean }) {
  const { t } = useLanguage();

  return (
    <li className={lead ? "lg:col-span-2" : ""}>
      <AnimateOnScroll>
        {item.image && (
          <div className="relative aspect-video overflow-hidden bg-[var(--bg-tertiary)]">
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
}

// How many items each group shows under "All" before it is expanded.
const PREVIEW_COUNT: Record<string, number> = {
  Website: 6,
  Demo: 8,
  "Mobile Apps": 6,
  "Open Source": 6,
};

export default function Portfolio({ data }: PortfolioProps) {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [expanded, setExpanded] = useState<string[]>([]);
  const { t } = useLanguage();

  const categories = [
    { id: "All", label: t.ui.allCategories },
    { id: "Website", label: t.ui.website },
    { id: "Demo", label: t.ui.demoSites },
    { id: "Mobile Apps", label: t.ui.mobileApps },
    { id: "Open Source", label: t.ui.openSource },
  ];

  const apps = data.items.filter((item) => item.category === "Mobile Apps");
  const openSource = data.items.filter((item) => item.category === "Open Source");
  const demos = data.items.filter((item) => item.category === "Demo");
  // Anything with a category the CMS invented still shows up here.
  const websites = data.items.filter(
    (item) => !apps.includes(item) && !openSource.includes(item) && !demos.includes(item)
  );

  const shows = (id: string, items: PortfolioItem[]) =>
    items.length > 0 && (activeTab === "All" || activeTab === id);

  const isExpanded = (id: string) => activeTab === id || expanded.includes(id);
  const visible = (id: string, items: PortfolioItem[]) =>
    isExpanded(id) ? items : items.slice(0, PREVIEW_COUNT[id]);

  const showAllButton = (id: string, label: string, items: PortfolioItem[]) =>
    !isExpanded(id) &&
    items.length > PREVIEW_COUNT[id] && (
      <button
        type="button"
        aria-label={`${t.ui.showAll}: ${label} (${items.length})`}
        onClick={() => setExpanded((ids) => [...ids, id])}
        className="link mt-10 inline-flex min-h-11 cursor-pointer items-center"
      >
        {t.ui.showAll} ({items.length})
      </button>
    );

  return (
    <section
      id="portfolio"
      aria-label={data.sectionTitle}
      className="section-padding bg-[var(--bg-primary)]"
    >
      <div className="shell">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <SectionHeader title={data.sectionTitle} subtitle={data.sectionSubtitle} />
          <Illustration name="portfolio" className="w-full max-w-48 lg:mr-16 lg:w-72 lg:max-w-none" />
        </div>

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
            <div>
              <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
                {visible("Website", websites).map((item, i) => (
                  <SiteCard key={item.title} item={item} lead={i < 2} />
                ))}
              </ul>
              {showAllButton("Website", t.ui.website, websites)}
            </div>
          )}

          {shows("Demo", demos) && (
            <div>
              <h3 className="display display-md">{t.ui.demoSites}</h3>
              <p className="mt-3 max-w-prose text-[var(--text-secondary)] text-pretty">
                {t.ui.demoSitesNote}
              </p>
              <ul className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
                {visible("Demo", demos).map((item) => (
                  <SiteCard key={item.title} item={item} />
                ))}
              </ul>
              {showAllButton("Demo", t.ui.demoSites, demos)}
            </div>
          )}

          {shows("Mobile Apps", apps) && (
            <div>
              <h3 className="display display-md">{t.ui.mobileApps}</h3>
              <ul className="mt-8 grid gap-x-12 gap-y-12 md:grid-cols-2">
                {visible("Mobile Apps", apps).map((item) => (
                  <li key={item.title}>
                    <AnimateOnScroll className="flex items-start gap-5 sm:gap-7">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt=""
                          width={144}
                          height={144}
                          className="h-24 w-24 shrink-0 rounded-[22%] object-cover sm:h-32 sm:w-32"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="display flex h-24 w-24 shrink-0 items-center justify-center rounded-[22%] bg-[var(--bg-tertiary)] text-4xl text-[var(--accent-text)] sm:h-32 sm:w-32 sm:text-5xl"
                        >
                          {item.title.charAt(0)}
                        </span>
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
              {showAllButton("Mobile Apps", t.ui.mobileApps, apps)}
            </div>
          )}

          {shows("Open Source", openSource) && (
            <div>
              <h3 className="display display-md">{t.ui.openSource}</h3>
              <ul className="mt-8 border-b border-[var(--border-color)]">
                {visible("Open Source", openSource).map((item) => (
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
              {showAllButton("Open Source", t.ui.openSource, openSource)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
