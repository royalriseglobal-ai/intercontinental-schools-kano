"use client";

import { useState } from "react";
import { X, Copy, Check, PhoneCall, Mail } from "lucide-react";
import { SCHOOL_INFO, SchoolDivision } from "@/lib/school-data";

type Props = {
  division: SchoolDivision | null;
  onClose: () => void;
};

export default function AdmissionsModal({ division, onClose }: Props) {
  const [childrenCount, setChildrenCount] = useState(1);
  const [transport, setTransport] = useState(true);
  const [parentName, setParentName] = useState("");
  const [copied, setCopied] = useState(false);

  if (!division) return null;

  const transportEstimate = transport ? 45000 * childrenCount : 0;
  const total = division.indicativeTermFee * childrenCount + transportEstimate;

  const brief = [
    `Admissions Inquiry — ${SCHOOL_INFO.name}`,
    `Division: ${division.stage} (${division.ages})`,
    `Children: ${childrenCount}`,
    `School Bus Estimate: ${transport ? `Yes (~₦${transportEstimate.toLocaleString()})` : "No"}`,
    `Indicative Term Total: ₦${total.toLocaleString()} (confirm official schedule)`,
    `Parent/Guardian: ${parentName || "Not provided"}`,
  ].join("\n");

  const mailto = `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(
    `Admissions Brief: ${division.stage}`
  )}&body=${encodeURIComponent(brief)}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(brief);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1324]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-sm border border-[#D8C59A]/40 bg-[#111B33] p-6 text-[#F8F5EE] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-sm p-1 text-[#A7B4CE] hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E2C275]">
          Admissions Estimate
        </p>
        <h3 className="mt-1 font-serif text-2xl font-medium text-white">
          {division.stage}
        </h3>

        <div className="mt-5 space-y-3.5">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#C8D2E6]">
              Parent / Guardian Name
            </label>
            <input
              type="text"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="e.g. Alhaji Musa"
              className="mt-1 w-full rounded-sm border border-white/15 bg-[#0B1324] px-3 py-2 text-sm text-white outline-none focus:border-[#E2C275]"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#C8D2E6]">
              Number of Students
            </label>
            <input
              type="number"
              min={1}
              max={6}
              value={childrenCount}
              onChange={(e) =>
                setChildrenCount(Math.max(1, Number(e.target.value) || 1))
              }
              className="mt-1 w-full rounded-sm border border-white/15 bg-[#0B1324] px-3 py-2 text-sm text-white outline-none focus:border-[#E2C275]"
            />
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-sm border border-white/10 bg-[#0B1324] px-3.5 py-2.5 text-xs text-[#E2E8F5]">
            <span>Include Indicative Bus Route (~₦45k / child)</span>
            <input
              type="checkbox"
              checked={transport}
              onChange={(e) => setTransport(e.target.checked)}
              className="h-4 w-4 accent-[#E2C275]"
            />
          </label>
        </div>

        <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-4">
          <span className="text-xs uppercase tracking-[0.14em] text-[#A7B4CE]">
            Indicative Term Total
          </span>
          <span className="font-serif text-2xl font-semibold text-[#E2C275]">
            ₦{total.toLocaleString()}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-white/20 px-3 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
          <a
            href={mailto}
            className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#E2C275]/60 px-3 py-2.5 text-xs font-semibold text-[#E2C275] hover:bg-white/5"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <a
            href={`tel:${SCHOOL_INFO.phone}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#E2C275] px-3 py-2.5 text-xs font-semibold text-[#0B1324] hover:bg-[#EED38E]"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            Call
          </a>
        </div>
      </div>
    </div>
  );
}
