"use client";
import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X, Zap } from "lucide-react";
import { CV_URL, portfolioData } from "@/data/portfolio";
import { useLang, type Lang } from "@/context/LanguageContext";

const langs: { code: Lang; label: string }[] = [
  { code: "uz", label: "UZ" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

export default function Navbar() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  const { lang, setLang } = useLang();
  const { navLinks, ui } = portfolioData[lang];

  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <a href="#" className="flex items-center gap-2 font-display font-bold">
          <Zap className="h-5 w-5 text-amber" aria-hidden />{" "}
{lang === "ru" ? "И. Тохиржонов" : "I. Tohirjonov"}
        </a>
        <ul className="hidden items-center gap-5 text-sm text-muted xl:flex">
          {navLinks.map((l) => (
            <li key={l.href}><a href={l.href} className="transition-colors hover:text-ink">{l.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {/* 3 tilli almashtirgich */}
          <div className="flex items-center rounded-lg border border-line bg-surface p-0.5 text-xs font-semibold" role="group" aria-label="Tilni tanlash">
            {langs.map((item) => (
              <button
                key={item.code}
                onClick={() => setLang(item.code)}
                className={`rounded-md px-2 py-1 transition ${
                  lang === item.code ? "bg-amber text-slate-900" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <a href={CV_URL} download className="hidden items-center gap-2 rounded-lg bg-amber px-3 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-110 sm:inline-flex">
            <Download className="h-4 w-4" aria-hidden /> {ui.downloadCvNav}
          </a>
          <button onClick={toggle} aria-label="Mavzuni almashtirish" className="rounded-lg border border-line bg-surface p-2 hover:border-cyan">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Menyu" className="rounded-lg border border-line bg-surface p-2 xl:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-line bg-bg/95 px-4 py-3 xl:hidden">
          {navLinks.map((l) => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block py-2 text-muted hover:text-ink">{l.label}</a></li>
          ))}
          <li className="pt-2 sm:hidden">
            <a href={CV_URL} download className="inline-flex items-center gap-2 rounded-lg bg-amber px-3 py-2 text-sm font-semibold text-slate-900">
              <Download className="h-4 w-4" /> {ui.downloadCvNav}
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}