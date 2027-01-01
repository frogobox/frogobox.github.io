import AnimateOnScroll from "./AnimateOnScroll";

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  className?: string;
}

export default function SectionHeader({ title, subtitle, className = "" }: SectionHeaderProps) {
  return (
    <AnimateOnScroll className={className}>
      <h2 className="display display-lg max-w-3xl">{title}</h2>
      <p className="mt-5 max-w-xl text-lg text-[var(--text-secondary)] text-pretty">{subtitle}</p>
    </AnimateOnScroll>
  );
}
