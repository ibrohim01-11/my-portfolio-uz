"use client";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const { lang } = useLang();
  const { profile, ui } = portfolioData[lang];

  const rows = [
    { icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, text: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` },
    { icon: Send, text: `Telegram (${profile.telegramHandle})`, href: profile.telegram },
    { icon: Linkedin, text: "LinkedIn", href: profile.linkedin },
    { icon: Github, text: "GitHub", href: profile.github },
    { icon: MapPin, text: profile.location, href: "" },
  ];

  return (
    <section id="aloqa" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading title={ui.contactTitle} lead={ui.contactLead} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {rows.map(({ icon: Icon, text, href }) => (
          <li key={text} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 text-sm transition hover:border-cyan">
            <Icon className="h-5 w-5 text-cyan" aria-hidden />
            {href ? (
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="hover:text-cyan"
              >
                {text}
              </a>
            ) : (
              <span>{text}</span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-16 border-t border-line pt-6 text-sm text-muted">
        © 2026 {profile.name}
      </p>
    </section>
  );
}