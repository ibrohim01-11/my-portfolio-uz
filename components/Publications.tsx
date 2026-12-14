"use client";
import { BookOpen } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "./SectionHeading";

export default function Publications() {
  const { lang } = useLang();
  const { publications, ui } = portfolioData[lang];

  return (
    <section id="maqolalar" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading title={ui.publicationsTitle} />
      <div className="space-y-4">
        {publications.map((p) => (
          <article key={p.title} className="flex gap-4 rounded-xl border border-line bg-surface p-6">
            <BookOpen className="mt-1 h-5 w-5 shrink-0 text-amber" aria-hidden />
            <div>
              <p className="text-sm text-muted">{p.kind} · {p.date}</p>
              <h3 className="mt-1 font-display text-lg font-semibold italic">{p.title}</h3>
              <p className="mt-2 max-w-[75ch] text-sm text-muted">{p.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}