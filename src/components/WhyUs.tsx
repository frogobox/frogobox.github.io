"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeader from "./SectionHeader";

interface WhyUsProps {
  data: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
}

export default function WhyUs({ data }: WhyUsProps) {
  return (
    <section
      id="why-us"
      aria-label={data.sectionTitle}
      className="section-padding bg-[var(--bg-secondary)]"
    >
      <div className="shell grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <SectionHeader
          title={data.sectionTitle}
          subtitle={data.sectionSubtitle}
          className="lg:sticky lg:top-32 lg:self-start"
        />

        <ul className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:gap-y-20">
          {data.items.map((item, i) => (
            <li key={i}>
              <AnimateOnScroll>
                <h3 className="display display-md">{item.title}</h3>
                <p className="mt-3 text-[var(--text-secondary)] text-pretty">{item.description}</p>
              </AnimateOnScroll>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
