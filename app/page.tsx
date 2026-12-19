"use client";

import { useState } from "react";
import { GraduationCap, Check, ArrowUpRight, PhoneCall } from "lucide-react";
import {
  DIVISIONS,
  SCHOOL_FAQS,
  SCHOOL_INFO,
  SCHOOL_STATS,
  SchoolDivision,
} from "@/lib/school-data";
import AdmissionsModal from "@/components/AdmissionsModal";

export default function HomePage() {
  const [selected, setSelected] = useState<SchoolDivision | null>(null);

  return (
    <main className="min-h-screen bg-[#F5F1E6] text-[#111B33]">
      <header className="sticky top-0 z-30 border-b border-[#E2C275]/25 bg-[#0C1426]/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#E2C275]/60 bg-[#15223E] font-serif text-base text-[#E2C275]">
              IC
            </div>
            <div>
              <span className="font-serif text-xl">{SCHOOL_INFO.shortName}</span>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8B482]">
                {SCHOOL_INFO.city}
              </p>
            </div>
          </div>
          <a
            href={`tel:${SCHOOL_INFO.phone}`}
            className="inline-flex items-center gap-2 rounded-sm bg-[#E2C275] px-4 py-2 text-xs font-semibold uppercase text-[#0C1426]"
          >
            <PhoneCall className="h-3.5 w-3.5" /> Admissions Line
          </a>
        </div>
      </header>

      <section className="border-b border-[#E2C275]/20 bg-gradient-to-b from-[#0C1426] to-[#17274A] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="inline-flex items-center gap-2 rounded-sm border border-[#E2C275]/35 bg-[#E2C275]/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E2C275]">
            <GraduationCap className="h-4 w-4" />
            {SCHOOL_INFO.termWindow}
          </p>
          <h1 className="mt-6 max-w-3xl font-serif text-4xl sm:text-5xl">
            Where Kano families build{" "}
            <span className="italic text-[#E2C275]">lasting academic</span>{" "}
            discipline.
          </h1>
          <div className="mt-12 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-3">
            {SCHOOL_STATS.map(([v, l]) => (
              <div
                key={l}
                className="rounded-sm border border-white/10 bg-white/[0.04] px-5 py-4"
              >
                <p className="font-serif text-2xl text-[#E2C275]">{v}</p>
                <p className="mt-1 text-xs text-[#C8D2E6]">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-3">
          {DIVISIONS.map((div, i) => (
            <article
              key={div.id}
              className="relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#DDD3BC] bg-white p-7 shadow-sm"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#111B33] via-[#C8A456] to-[#111B33]" />
              <div>
                <div className="flex justify-between text-[11px] font-semibold uppercase text-[#8B6B29]">
                  <span>{div.ages}</span>
                  <span>0{i + 1}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl">{div.stage}</h2>
                <p className="mt-2 text-sm text-[#4A5568]">{div.focus}</p>
                <p className="mt-4 rounded-sm bg-[#F8F5EE] px-4 py-3 font-serif text-xl font-semibold">
                  From {"\u20A6"}
                  {div.indicativeTermFee.toLocaleString()} / term
                </p>
                <ul className="mt-4 space-y-2 border-t border-[#EFEAE0] pt-4 text-xs text-[#334155]">
                  {div.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#8B6B29]" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setSelected(div)}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#111B33] px-4 py-3.5 text-xs font-semibold uppercase text-white hover:bg-[#E2C275] hover:text-[#0C1426]"
              >
                Estimate &amp; Inquire <ArrowUpRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {SCHOOL_FAQS.map(([q, a]) => (
            <div
              key={q}
              className="rounded-sm border border-[#DDD3BC] bg-white p-6"
            >
              <h3 className="font-serif text-lg">{q}</h3>
              <p className="mt-2 text-xs text-[#4A5568]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <AdmissionsModal division={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
