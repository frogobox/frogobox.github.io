"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Emblem from "./Emblem";
import Icon from "./Icon";
import { useLanguage } from "@/lib/LanguageContext";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { label: t.ui.navServices, href: "#services" },
    { label: t.ui.navWhyUs, href: "#why-us" },
    { label: t.ui.navPortfolio, href: "#portfolio" },
    { label: t.ui.navTestimonials, href: "#testimonials" },
    { label: t.ui.navBusinessPlan || "Proposal Kemitraan", href: "/business-plan", isRoute: true },
    { label: t.ui.navContact, href: "#contact" },
  ];

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleSectionObserver = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${entry.target.id}`);
            }
          });
        },
        { threshold: 0, rootMargin: "-80px 0px -50% 0px" }
      );

      const sections = document.querySelectorAll("section[id]");
      sections.forEach((section) => observer.observe(section));
      return () => sections.forEach((section) => observer.unobserve(section));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    const cleanup = handleSectionObserver();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cleanup?.();
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const desktopLinks = navLinks.filter((link) => link.href !== "#contact");

  return (
    <header
      id="navbar"
      className={`lacquer fixed inset-x-0 top-0 z-50 border-b border-[var(--border-color)] transition-colors duration-300 ${
        scrolled || mobileOpen ? "" : "!border-transparent !bg-transparent"
      }`}
    >
      <nav
        aria-label="Navigasi Utama"
        className={`shell flex items-center justify-between transition-[height] duration-300 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex min-h-11 items-center gap-3"
          aria-label="Frogobox Beranda"
        >
          <Emblem className="w-8 text-[var(--accent-text)]" />
          <span className="display text-xl max-[359px]:hidden">Frogobox</span>
        </a>

        <div className="hidden items-center gap-7 xl:flex">
          {desktopLinks.map((link) => {
            const style = `inline-flex min-h-11 items-center border-b cursor-pointer whitespace-nowrap text-[0.9375rem] transition-colors ${
              activeSection === link.href
                ? "border-[var(--accent-text)] text-[var(--text-primary)]"
                : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`;
            return link.isRoute ? (
              <Link key={link.href} href={link.href} className={style}>
                {link.label}
              </Link>
            ) : (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className={style}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "id" : "en")}
            className="flex min-h-11 cursor-pointer items-center gap-2 px-2 text-[0.9375rem] text-[var(--text-tertiary)]"
            aria-label={language === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English"}
          >
            <span className={language === "en" ? "text-[var(--accent-text)]" : ""}>EN</span>
            <span className={language === "id" ? "text-[var(--accent-text)]" : ""}>ID</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick("#contact")}
            className="btn-secondary ml-3 !hidden !min-h-11 !px-5 !py-2 md:!inline-flex"
          >
            {t.ui.contactUs}
          </button>

          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="-mr-2.5 flex h-11 w-11 cursor-pointer items-center justify-center xl:hidden"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <Icon name={mobileOpen ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="shell animate-fade-in max-h-[calc(100dvh-5rem)] overflow-y-auto pb-8 xl:hidden"
        >
          {navLinks.map((link) => {
            const style =
              "display flex min-h-14 w-full cursor-pointer items-center border-t border-[var(--border-color)] text-left text-xl transition-colors hover:text-[var(--accent-text)]";
            return link.isRoute ? (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={style}
              >
                {link.label}
              </Link>
            ) : (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className={style}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
