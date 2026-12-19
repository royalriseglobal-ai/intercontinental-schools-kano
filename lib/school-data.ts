export type SchoolDivision = {
  id: string;
  stage: string;
  ages: string;
  focus: string;
  highlights: string[];
  indicativeTermFee: number;
};

export const SCHOOL_INFO = {
  name: "Intercontinental Schools",
  shortName: "ICS Kano",
  city: "Kano State, Nigeria",
  phone: "+2348000000000",
  displayPhone: "+234 800 000 0000",
  email: "admissions@ics-kano-preview.ng",
  termWindow: "2026/2027 Admissions Cycle \u00B7 Concept Preview",
} as const;

export const SCHOOL_STATS = [
  ["3 Divisions", "Early Years, Primary & Secondary"],
  ["WAEC \u00B7 NECO", "Science, arts & exam readiness"],
  ["Bus Routing", "Parent-verified pickup windows"],
] as const;

export const DIVISIONS: SchoolDivision[] = [
  {
    id: "early-years",
    stage: "Early Years & Foundation",
    ages: "Ages 2 \u2013 5",
    focus: "Phonics, numeracy readiness, guided play, and safe drop-off routines.",
    highlights: ["Small class ratios", "Structured snack & rest", "Parent pickup verification"],
    indicativeTermFee: 145000,
  },
  {
    id: "primary",
    stage: "Primary School",
    ages: "Ages 6 \u2013 11",
    focus: "Core literacy, STEM foundations, reading clubs, and continuous assessment.",
    highlights: ["Weekly progress updates", "ICT & library access", "Sports & house activities"],
    indicativeTermFee: 195000,
  },
  {
    id: "secondary",
    stage: "Junior & Senior Secondary",
    ages: "Ages 12 \u2013 17",
    focus: "Exam preparation (WAEC/NECO/UTME readiness), sciences, and mentorship.",
    highlights: ["Lab practicals", "Career & subject guidance", "Termly parent briefings"],
    indicativeTermFee: 260000,
  },
];

export const SCHOOL_FAQS = [
  [
    "Can we tour before paying placement fees?",
    "Yes. Copy or email a division brief, then confirm a weekday walkthrough with admissions.",
  ],
  [
    "How are sibling and bus fees finalized?",
    "The calculator gives an indicative estimate; confirm route zones and concessions with the bursar.",
  ],
  [
    "Are mid-term transfers supported?",
    "Subject to placement assessment and seat availability in the target class.",
  ],
] as const;
