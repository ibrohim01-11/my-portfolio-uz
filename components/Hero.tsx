"use client";
import { motion } from "framer-motion";
import { MapPin, Download, Mail } from "lucide-react";
import { CV_URL, portfolioData } from "@/data/portfolio";
import { useLang } from "@/context/LanguageContext";

export default function Hero() {
  const { lang } = useLang();
  const { profile, ui } = portfolioData[lang];

  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:pt-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-cyan" /> {ui.badge}
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-3xl text-xl text-muted sm:text-2xl">{profile.title}</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted"><MapPin className="h-4 w-4 text-amber" />{profile.location}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#loyihalar" className="rounded-lg bg-amber px-5 py-3 font-semibold text-slate-900 hover:brightness-110">{ui.viewProjects}</a>
            <a href={CV_URL} download className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 font-semibold hover:border-cyan"><Download className="h-4 w-4" />{ui.downloadCv}</a>
            <a href="#aloqa" className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 font-semibold hover:border-cyan"><Mail className="h-4 w-4" />{ui.contactMe}</a>
          </div>
        </motion.div>
        <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          {profile.stats.map((s) => (
            <div key={s.label} className="bg-surface p-5">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-amber">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}