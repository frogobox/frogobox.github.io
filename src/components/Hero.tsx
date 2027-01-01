"use client";

import { useEffect, useState, useRef, useSyncExternalStore, type PointerEvent } from "react";
import Link from "next/link";
import Emblem from "./Emblem";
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
  const [playing, setPlaying] = useState(false);
  const emblemRef = useRef<HTMLDivElement>(null);

  // The film is decorative, so it is only mounted in the browser and never for reduced motion.
  const origin = useSyncExternalStore(
    emptySubscribe,
    () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "" : window.location.origin,
    () => ""
  );

  // Reveal the film only once the player reports playback (state 1). If YouTube is blocked or
  // the video is unavailable, the emblem plate stays instead of an error frame.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://www.youtube.com" || typeof e.data !== "string") return;
      try {
        if (JSON.parse(e.data)?.info?.playerState === 1) setPlaying(true);
      } catch {
        // Not a player message
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const moveLight = (e: PointerEvent<HTMLElement>) => {
    const el = emblemRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--lx", `${((e.clientX - box.left) / box.width) * 100}%`);
    el.style.setProperty("--ly", `${((e.clientY - box.top) / box.height) * 100}%`);
  };

  const videoId = data?.videoId || "68qCWu81CCA";

  return (
    <section
      id="hero"
      aria-label={t.site.name}
      onPointerMove={moveLight}
      className="lacquer relative overflow-hidden"
    >
      <div
        ref={emblemRef}
        aria-hidden="true"
        className="emblem emblem-relief pointer-events-none absolute -right-28 top-20 w-80 opacity-50 sm:w-[28rem] lg:right-[max(-4rem,calc(50vw-46rem))] lg:top-28 lg:w-[26rem] lg:opacity-100 xl:w-[34rem]"
      />

      <div className="shell relative pt-36 pb-16 sm:pt-44 lg:pt-48 lg:pb-24">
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

      <div className="shell relative pb-20 lg:pb-28" aria-hidden="true">
        <div className="relative aspect-video overflow-hidden bg-ink-950 sm:aspect-[21/9]">
          <Emblem className="absolute left-1/2 top-1/2 w-20 -translate-x-1/2 -translate-y-1/2 text-ink-700" />
          {origin && (
            <iframe
              className={`pointer-events-none absolute left-1/2 top-1/2 aspect-video w-[108%] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-1000 ${
                playing ? "opacity-100" : "opacity-0"
              }`}
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3&enablejsapi=1&origin=${encodeURIComponent(origin)}`}
              title={t.site.name}
              tabIndex={-1}
              allow="autoplay; encrypted-media; picture-in-picture"
              onLoad={(e) =>
                e.currentTarget.contentWindow?.postMessage(
                  JSON.stringify({ event: "listening", id: 1, channel: "widget" }),
                  "https://www.youtube.com"
                )
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}
