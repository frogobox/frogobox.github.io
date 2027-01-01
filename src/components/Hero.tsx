"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";

interface HeroProps {
  data: {
    title: string;
    highlight: string;
    tagline: string;
    videoId: string;
    ctaPrimary: { text: string; href: string };
    ctaSecondary: { text: string; href: string };
  };
}

const emptySubscribe = () => () => {};

export default function Hero({ data }: HeroProps) {
  const { t } = useLanguage();
  const [videoLoaded, setVideoLoaded] = useState(false);

  const origin = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => ""
  );

  // Reveal the video even if the iframe's load event is deferred.
  useEffect(() => {
    const timer = setTimeout(() => setVideoLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const videoId = data?.videoId || "68qCWu81CCA";

  return (
    <section
      id="hero"
      aria-label={t.site.name}
      className="lacquer relative flex min-h-[92svh] items-center overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {origin && (
          <iframe
            className={`absolute left-1/2 top-1/2 h-[84.375vw] min-h-[120vh] w-[150vw] min-w-[213.33vh] -translate-x-1/2 -translate-y-1/2 border-0 transition-opacity duration-1000 ${
              videoLoaded ? "opacity-100" : "opacity-0"
            }`}
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&modestbranding=1&rel=0&playsinline=1&enablejsapi=1&disablekb=1&fs=0&iv_load_policy=3&origin=${encodeURIComponent(origin)}`}
            title={t.site.name}
            tabIndex={-1}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            onLoad={() => setVideoLoaded(true)}
          />
        )}
        <div className="absolute inset-0 bg-ink-950/80 lg:bg-transparent lg:bg-linear-to-r lg:from-ink-950/90 lg:via-ink-950/75 lg:via-50% lg:to-ink-950/35" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink-950/80 to-transparent" />
      </div>

      <div className="shell relative pt-32 pb-20 lg:pt-36 lg:pb-28">
        <h1 className="display display-xl animate-fade-in-up max-w-[9.6em]">
          {data.title} <span className="text-[var(--accent-text)]">{data.highlight}</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg text-[var(--text-secondary)] text-pretty">
          {data.tagline}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a href={data.ctaPrimary.href} className="btn-primary">
            {data.ctaPrimary.text}
          </a>
          <a href={data.ctaSecondary.href} className="btn-secondary">
            {data.ctaSecondary.text}
          </a>
          <Link href="/business-plan" className="link px-1 py-3 text-center sm:ml-3">
            {t.ui.partnershipProposal}
          </Link>
        </div>
      </div>
    </section>
  );
}
