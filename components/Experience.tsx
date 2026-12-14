"use client";
import { portfolioData } from "@/data/portfolio";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const { lang } = useLang();
  const { experience, ui } = portfolioData[lang];

  return (
    <section id="talim" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading title={ui.experienceTitle} />
      <ol className="relative space-y-10 border-l border-line pl-8">
        {experience.map((e) => (
          <li key={e.title} className="relative">
            <span className="absolute -left-[37px] top-2 h-3 w-3 rounded-full bg-amber ring-4 ring-bg" aria-hidden />
            <p className="text-sm font-semibold text-cyan">{e.period}</p>
            <h3 className="mt-1 font-display text-xl font-semibold">{e.title}</h3>
            <p className="text-muted">{e.org}</p>
            <ul className="mt-3 max-w-[75ch] list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}