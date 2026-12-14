"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { portfolioData, type Certificate } from "@/data/portfolio";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "./SectionHeading";

function Img({ c, className }: { c: Certificate; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div className={`flex flex-col items-center justify-center gap-2 border border-dashed border-amber/50 bg-bg p-4 text-center ${className ?? ""}`}>
        <Award className="h-10 w-10 text-amber" aria-hidden />
        <span className="text-sm font-semibold">{c.title}</span>
        <span className="text-xs text-muted">{c.issuer}</span>
      </div>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={c.image} alt={c.title} loading="lazy" onError={() => setFailed(true)} className={className} />;
}

export default function Certificates() {
  const { lang } = useLang();
  const { certFilters, certifications, ui } = portfolioData[lang];
  const [f, setF] = useState(certFilters[0]);
  const [idx, setIdx] = useState<number | null>(null);

  useEffect(() => {
    setF(certFilters[0]);
    setIdx(null);
  }, [lang, certFilters]);

  const list = certifications.filter((c) => f === ui.allFilter || c.category === f);
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (idx === null) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [idx, go]);

  const cur = idx !== null ? list[idx] : null;

  return (
    <section id="sertifikatlar" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading title={ui.certsTitle} />
      <div className="mb-8 flex flex-wrap gap-2">
        {certFilters.map((x) => (
          <button key={x} onClick={() => setF(x)} aria-pressed={f === x}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${f === x ? "border-amber bg-amber text-slate-900" : "border-line bg-surface text-muted hover:border-cyan"}`}>{x}</button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c, i) => (
          <article key={c.title} className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
            <button onClick={() => setIdx(i)} aria-label={c.title} className="block aspect-[4/3] overflow-hidden">
              <Img c={c} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </button>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-display font-semibold leading-snug">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.issuer}</p>
              <p className="text-xs text-cyan">{c.date}</p>
              <button onClick={() => setIdx(i)} className="mt-4 inline-flex items-center gap-2 self-start text-sm font-semibold text-amber hover:underline">
                <ZoomIn className="h-4 w-4" />{ui.zoomImage}
              </button>
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {cur && (
          <motion.div role="dialog" aria-modal="true" aria-label={cur.title}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={() => setIdx(null)}>
            <button aria-label="Close" onClick={() => setIdx(null)} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"><X /></button>
            <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-6"><ChevronLeft /></button>
            <button aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-6"><ChevronRight /></button>
            <motion.figure key={cur.title} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="flex max-h-full w-full max-w-4xl flex-col gap-4 overflow-auto rounded-xl bg-surface p-4" onClick={(e) => e.stopPropagation()}>
              <Img c={cur} className="mx-auto max-h-[65vh] w-auto max-w-full rounded-lg object-contain" />
              <figcaption>
                <h3 className="font-display text-lg font-semibold">{cur.title}</h3>
                <p className="text-sm text-muted">{cur.issuer} · {cur.date}</p>
                <p className="mt-2 text-sm">{cur.description}</p>
                <p className="mt-2 text-xs text-muted">{(idx ?? 0) + 1} / {list.length}</p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}