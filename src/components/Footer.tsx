"use client";

import { useState } from "react";
import Link from "next/link";
import Emblem from "./Emblem";
import Honeypot from "./Honeypot";
import Icon from "./Icon";
import { useLanguage } from "@/lib/LanguageContext";
import { useContactRequest } from "@/lib/useContactRequest";

interface FooterProps {
  data: {
    description: string;
    navigation: { label: string; href: string }[];
    social: { platform: string; url: string; label: string }[];
    copyright: string;
  };
  siteName: string;
}

export default function Footer({ data, siteName }: FooterProps) {
  const { t } = useLanguage();
  const { status, send } = useContactRequest();
  const [email, setEmail] = useState("");

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = String(new FormData(e.currentTarget).get("website") ?? "");
    if (await send({ type: "newsletter", email, website })) setEmail("");
  };

  return (
    <footer aria-label={siteName} className="lacquer border-t border-[var(--border-color)]">
      <div className="shell pt-16 pb-10 lg:pt-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[5fr_3fr_4fr]">
          <div>
            <div className="flex items-center gap-4">
              <Emblem className="w-11 shrink-0 text-[var(--accent-text)]" />
              <span className="display text-xl leading-snug">{siteName}</span>
            </div>
            <p className="mt-6 max-w-sm text-[var(--text-secondary)] text-pretty">{data.description}</p>
            <div className="-ml-3 mt-5 flex">
              {data.social.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-11 w-11 items-center justify-center text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-text)]"
                >
                  <Icon name={item.platform} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold">{t.ui.quickLinks}</h3>
            <ul className="mt-4">
              {data.navigation.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-text)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/business-plan"
                  className="inline-block py-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-text)]"
                >
                  {t.ui.partnershipProposal}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">{t.ui.stayUpdated}</h3>
            <p className="mt-4 text-[var(--text-secondary)] text-pretty">{t.ui.newsletterSubtitle}</p>
            <form onSubmit={handleSubscribe} className="relative mt-4 flex items-end gap-4">
              <Honeypot />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.ui.placeholderNewsletter}
                aria-label={t.ui.emailAddress}
                className="field min-w-0 flex-1"
              />
              <button type="submit" disabled={status === "sending"} className="btn-secondary">
                {status === "sending" ? t.ui.messageSending : t.ui.newsletterButton}
              </button>
            </form>
            {(status === "sent" || status === "failed") && (
              <p role={status === "sent" ? "status" : "alert"} className="mt-3 text-[var(--accent-text)]">
                {status === "sent" ? t.ui.newsletterSuccess : t.ui.newsletterFailed}
              </p>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--border-color)] pt-8 text-[0.9375rem] text-[var(--text-tertiary)] sm:flex-row">
          <p>{data.copyright}</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-[var(--accent-text)]">
              {t.ui.privacyPolicy}
            </Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-[var(--accent-text)]">
              {t.ui.termsOfService}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
