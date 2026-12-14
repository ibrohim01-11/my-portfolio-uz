"use client";
import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { projectFilters, projects } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  const [f, setF] = useState<(typeof projectFilters)[number]>("Barchasi");
  const list = projects.filter((p) => f === "Barchasi" || p.category === f);
  return (
    <section id="loyihalar" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading title="Loyihalar" lead="Amaliy sun'iy intellekt va ma'lumotlar tahlili tizimlari." />
      <div className="mb-8 flex flex-wrap gap-2">
        {projectFilters.map((x) => (
          <button key={x} onClick={() => setF(x)} aria-pressed={f === x}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${f === x ? "border-amber bg-amber text-slate-900" : "border-line text-muted hover:border-cyan"}`}>{x}</button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {list.map((p) => (
          <article key={p.title} className="flex flex-col rounded-xl border border-line bg-surface p-6 transition hover:border-cyan">
            <span className="text-xs font-semibold text-cyan">{p.category}</span>
            <h3 className="mt-2 font-display text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => <li key={t} className="rounded-md bg-bg px-2 py-1 text-xs text-muted ring-1 ring-line">{t}</li>)}
            </ul>
            {(p.demo || p.github) && (
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-line pt-4 text-sm">
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-amber transition hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-cyan transition hover:underline"
                  >
                    <Github className="h-4 w-4" />
                    Source Code
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}