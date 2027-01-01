"use client";

import { useState } from "react";
import AnimateOnScroll from "./AnimateOnScroll";
import Honeypot from "./Honeypot";
import Illustration from "./Illustration";
import SectionHeader from "./SectionHeader";
import { useLanguage } from "@/lib/LanguageContext";
import { useContactRequest } from "@/lib/useContactRequest";

interface ContactFormProps {
  data: {
    sectionTitle: string;
    sectionSubtitle: string;
    email: string;
    phone: string;
    address: string;
    formButton: string;
  };
}

export default function ContactForm({ data }: ContactFormProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const { status, send } = useContactRequest();
  const { language, t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = String(new FormData(e.currentTarget).get("website") ?? "");
    const sent = await send({ ...formData, website });
    if (sent) setFormData({ name: "", email: "", message: "" });
  };

  const mailto = `mailto:${data.email}?subject=${encodeURIComponent(formData.name)}&body=${encodeURIComponent(`${formData.message}\n\n${formData.name}\n${formData.email}`)}`;

  const contactInfo = [
    {
      label: "Email",
      value: data.email,
      href: `mailto:${data.email}`,
      target: undefined,
      rel: undefined,
    },
    {
      label: language === "en" ? "Phone" : "Telepon",
      value: data.phone,
      href: `tel:${data.phone.replace(/\s/g, "")}`,
      target: undefined,
      rel: undefined,
    },
    {
      label: language === "en" ? "Address" : "Alamat",
      value: data.address,
      href: "https://maps.google.com/?q=Probolinggo,+East+Java,+Indonesia",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  ];

  return (
    <section
      id="contact"
      aria-label={data.sectionTitle}
      className="section-padding bg-[var(--bg-primary)]"
    >
      <div className="shell grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <SectionHeader title={data.sectionTitle} subtitle={data.sectionSubtitle} />
          <dl className="mt-10 space-y-5">
            {contactInfo.map((info) => (
              <div key={info.label}>
                <dt className="text-[0.9375rem] text-[var(--text-secondary)]">{info.label}</dt>
                <dd>
                  <a
                    href={info.href}
                    target={info.target}
                    rel={info.rel}
                    className="link inline-block py-1 text-lg [overflow-wrap:anywhere]"
                  >
                    {info.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <AnimateOnScroll>
          <form onSubmit={handleSubmit} className="relative space-y-9">
            <div>
              <label htmlFor="contact-name" className="block font-semibold">
                {t.ui.fullName}
              </label>
              <input
                type="text"
                autoComplete="name"
                id="contact-name"
                name="name"
                maxLength={100}
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={t.ui.placeholderName}
                className="field"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block font-semibold">
                {t.ui.emailAddress}
              </label>
              <input
                type="email"
                autoComplete="email"
                id="contact-email"
                name="email"
                maxLength={254}
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder={t.ui.placeholderEmail}
                className="field"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block font-semibold">
                {t.ui.projectDetails}
              </label>
              <textarea
                rows={4}
                id="contact-message"
                name="message"
                maxLength={5000}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={t.ui.placeholderMessage}
                className="field resize-y"
              />
            </div>

            <Honeypot />

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary w-full sm:w-auto"
            >
              {status === "sending" ? t.ui.messageSending : data.formButton}
            </button>

            {status === "sent" && (
              <p role="status" className="border-l border-[var(--accent-text)] pl-4">
                {t.ui.messageSuccess}
              </p>
            )}
            {status === "failed" && (
              <p role="alert" className="border-l border-[var(--accent-text)] pl-4">
                {t.ui.messageFailed}{" "}
                <a href={mailto} className="link [overflow-wrap:anywhere]">
                  {data.email}
                </a>
              </p>
            )}
          </form>
        </AnimateOnScroll>
      </div>

      <div className="shell mt-16 grid items-center gap-10 lg:mt-24 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <Illustration name="contact" className="w-full max-w-52 lg:max-w-80" />
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63196.48!2d113.18!3d-7.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7d59a1a6fba2f%3A0xfaa2a913fff5b024!2sProbolinggo%2C+East+Java%2C+Indonesia!5e0!3m2!1sen!2sus!4v1"
          className="h-72 w-full border-0 grayscale lg:h-96"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={t.ui.officeLocation}
        />
      </div>
    </section>
  );
}
