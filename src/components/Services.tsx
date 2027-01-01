"use client";

import Icon from "./Icon";
import AnimateOnScroll from "./AnimateOnScroll";
import Illustration from "./Illustration";
import SectionHeader from "./SectionHeader";

interface ServicesProps {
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

export default function Services({ data }: ServicesProps) {
  return (
    <section
      id="services"
      aria-label={data.sectionTitle}
      className="section-padding bg-[var(--bg-primary)]"
    >
      <div className="shell">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <SectionHeader title={data.sectionTitle} subtitle={data.sectionSubtitle} />
          <Illustration name="services" className="w-full max-w-44 lg:mr-16 lg:w-72 lg:max-w-none" />
        </div>

        <ul className="mt-14 border-b border-[var(--border-color)] lg:mt-16">
          {data.items.map((service, i) => (
            <li key={i} className="border-t border-[var(--border-color)]">
              <AnimateOnScroll className="grid gap-x-10 gap-y-4 py-9 md:grid-cols-[2.5rem_1fr_1fr] md:py-12">
                <Icon name={service.icon} className="h-8 w-8 text-[var(--accent-text)]" />
                <h3 className="display display-md max-w-[16em]">{service.title}</h3>
                <p className="max-w-prose text-[var(--text-secondary)] text-pretty">
                  {service.description}
                </p>
              </AnimateOnScroll>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
