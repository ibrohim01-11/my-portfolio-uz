import { Languages } from "lucide-react";
import { profile } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="haqida" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading title="Men haqimda" />
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <p className="max-w-[68ch] text-lg leading-relaxed">{profile.about}</p>
        <div className="rounded-xl border border-line bg-surface p-6">
          <h3 className="mb-3 flex items-center gap-2 font-display font-semibold"><Languages className="h-5 w-5 text-cyan" />Tillar</h3>
          <ul className="space-y-2 text-sm text-muted">
            {profile.languages.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}