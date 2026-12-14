"use client";
import { portfolioData } from "@/data/portfolio";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const { lang } = useLang();
  const { skills, ui } = portfolioData[lang];

  return (
    <section id="konikmalar" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading title={ui.skillsTitle} />
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((s) => (
          <div key={s.group} className="rounded-xl border border-line bg-surface p-6">
            <h3 className="font-display font-semibold text-amber">{s.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((i) => <li key={i} className="rounded-md bg-bg px-2.5 py-1 text-sm text-muted ring-1 ring-line">{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}