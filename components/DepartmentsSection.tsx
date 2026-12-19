"use client";
import { useState } from "react";
import { ArrowUpRight, Clock, PhoneCall, X } from "lucide-react";

const DEPTS = [
  ["outpatient", "General Outpatient & Family Medicine", "Mon-Sat · 8am-6pm", "From ₦15,000", "Consultations, acute triage, chronic follow-ups, and referrals.", "Bring prior lab results or medication lists."],
  ["diagnostics", "Laboratory & Diagnostic Imaging", "Mon-Sat · 7:30am-5pm", "From ₦25,000", "Core blood panels, screening profiles, ultrasound, and report handoff.", "Confirm fasting requirements before arrival."],
  ["maternal", "Maternal, Antenatal & Pediatrics", "Tue, Thu & Sat · 9am-3pm", "From ₦20,000", "Antenatal checkups, immunization guidance, and child wellness.", "Priority callback window for expectant families."],
  ["inpatient", "Minor Procedures & Inpatient Care", "24/7 Coverage", "From ₦35,000", "Day-case stabilization, observation wards, and specialist admission.", "Call triage desk before arriving for urgent cases."],
] as const;

export default function DepartmentsSection() {
  const [selected, setSelected] = useState<(typeof DEPTS)[number] | null>(null);
  return (
    <section id="departments" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
      <div className="border-b border-[#DDD6C7] pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1B4D3E]">Clinical Services</p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-[#0F2A22]">Departments &amp; Indicative Consults</h2>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {DEPTS.map(([id, name, hours, fee, summary, prep]) => (
          <article key={id} className="flex flex-col justify-between rounded-sm border border-[#DDD6C7] border-t-2 border-t-[#1B4D3E] bg-white p-6 shadow-sm">
            <div>
              <div className="flex justify-between text-xs text-[#4A5D55]">
                <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-[#1B4D3E]" />{hours}</span>
                <span className="font-serif font-semibold text-[#0F2A22]">{fee}</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-medium text-[#0F2A22]">{name}</h3>
              <p className="mt-2 text-sm text-[#3F524A]">{summary}</p>
              <p className="mt-3 rounded-sm bg-[#F5F2EA] px-3.5 py-2 text-xs text-[#4A5D55]">{prep}</p>
            </div>
            <button type="button" onClick={() => setSelected([id, name, hours, fee, summary, prep])} className="mt-6 inline-flex w-fit items-center gap-2 rounded-sm bg-[#0F2A22] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#1B4D3E]">
              Request Callback <ArrowUpRight className="h-4 w-4" />
            </button>
          </article>
        ))}
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#091914]/70 p-4" onClick={() => setSelected(null)}>
          <div className="relative w-full max-w-md rounded-sm bg-white p-6 text-[#0F2A22]" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setSelected(null)} className="absolute right-4 top-4"><X className="h-5 w-5" /></button>
            <h3 className="font-serif text-2xl">{selected[1]}</h3>
            <p className="mt-2 text-xs text-[#4A5D55]">{selected[5]}</p>
            <a href="tel:+2348000000000" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0F2A22] px-4 py-3 text-xs font-semibold uppercase text-white">
              <PhoneCall className="h-4 w-4" /> Call Triage Desk
            </a>
          </div>
        </div>
      )}
    </section>
  );
}