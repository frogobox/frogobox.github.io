"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";
import { useLanguage } from "@/lib/LanguageContext";

interface CTAProps {
  data: {
    title: string;
    subtitle: string;
    button: {
      text: string;
      href: string;
    };
  };
}

export default function CTA({ data }: CTAProps) {
  const { t } = useLanguage();

  return (
    <section id="cta" aria-label={data.title} className="lacquer relative overflow-hidden">
      <div
        aria-hidden="true"
        className="emblem emblem-relief pointer-events-none absolute -right-28 top-8 w-80 opacity-50 lg:-bottom-40 lg:top-auto lg:right-[max(2rem,calc(50vw-36rem))] lg:w-[30rem] lg:opacity-100"
      />
      <AnimateOnScroll className="shell section-padding relative">
        <h2 className="display display-xl max-w-[11em]">{data.title}</h2>
        <p className="mt-7 max-w-lg text-lg text-[var(--text-secondary)] text-pretty">
          {data.subtitle}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={data.button.href} className="btn-primary">
            {data.button.text}
          </a>
          <Link href="/business-plan" className="btn-secondary">
            {t.ui.partnershipProposal}
          </Link>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
