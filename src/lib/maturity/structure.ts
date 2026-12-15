// Nabeh AI Maturity Index: a general AI maturity framework for government and private entities.
// Derived from the structure of SDAIA's National AI Index (NAII, May 2025); questions are written in Nabeh's own wording.
// status: "naii" = same scope as the NAII domain, "adapted" = NAII domain widened for any sector, "new" = added by Nabeh.
export type MStatus = "naii" | "adapted" | "new";
export type MDomain = { code: string; ar: string; en: string; naii: string | null; status: MStatus; q: number };
export type MAxis = { ar: string; en: string; domains: MDomain[] };
export const mLevels = [
  { level: 0, ar: "لم تبدأ", en: "Not started", min: 0, max: 9, color: "#B8BCD0", dAr: "لا توجد مبادرات أو قدرات في الذكاء الاصطناعي.", dEn: "No AI initiatives or capabilities yet." },
  { level: 1, ar: "استكشاف", en: "Exploring", min: 10, max: 29, color: "#E9853A", dAr: "اهتمام وتجارب فردية بلا خطة أو ميزانية.", dEn: "Interest and ad-hoc trials, no plan or budget." },
  { level: 2, ar: "تجريب", en: "Experimenting", min: 30, max: 49, color: "#E8B931", dAr: "مشاريع تجريبية بأهداف محددة وفريق صغير.", dEn: "Pilots with defined goals and a small team." },
  { level: 3, ar: "تأسيس", en: "Formalizing", min: 50, max: 69, color: "#3FB27F", dAr: "استراتيجية وحوكمة وحالات استخدام في الإنتاج.", dEn: "Strategy, governance and use cases in production." },
  { level: 4, ar: "توسّع", en: "Scaling", min: 70, max: 89, color: "#3E8EDE", dAr: "الذكاء الاصطناعي في عدة وحدات بعائد مُقاس.", dEn: "AI across several units with measured returns." },
  { level: 5, ar: "تحوّل", en: "Transforming", min: 90, max: 100, color: "#7A5CF0", dAr: "الذكاء الاصطناعي جزء من نموذج العمل ومصدر ميزة تنافسية.", dEn: "AI is part of the business model and a competitive edge." },
];

export type MPillar = { ar: string; en: string; axes: MAxis[] };

const d = (code: string, ar: string, en: string, naii: string | null, status: MStatus, q = 1): MDomain => ({ code, ar, en, naii, status, q });

export const structure: MPillar[] = [
  { ar: "القيادة والتوجّه", en: "Lead", axes: [
    { ar: "الاستراتيجية والقيمة", en: "Strategy & Value", domains: [
      d("M01", "الرؤية والتخطيط", "Vision & Planning", "D01", "naii"),
      d("M02", "محفظة حالات الاستخدام", "Use-Case Portfolio", "D02", "adapted", 2),
      d("M03", "الاستثمار والعائد", "Investment & ROI", "D03", "adapted", 2),
    ]},
    { ar: "القيادة والثقافة", en: "Leadership & Culture", domains: [
      d("M04", "رعاية الإدارة العليا", "Executive Sponsorship", null, "new"),
      d("M05", "إدارة التغيير والوعي", "Change & Awareness", null, "new"),
    ]},
    { ar: "الحوكمة والمخاطر", en: "Governance & Risk", domains: [
      d("M06", "الأطر والسياسات", "Frameworks & Policies", "D04", "naii"),
      d("M07", "الهيكل والأدوار", "Structure & Roles", "D05", "naii"),
      d("M08", "الموثوقية والذكاء الاصطناعي المسؤول", "Reliability & Responsible AI", "D06", "naii"),
      d("M09", "الامتثال التنظيمي", "Regulatory Compliance", "D07", "adapted"),
      d("M10", "مخاطر النماذج والموردين", "Model & Vendor Risk", null, "new"),
    ]},
  ]},
  { ar: "الأسس والممكنات", en: "Build", axes: [
    { ar: "البيانات", en: "Data", domains: [
      d("M11", "التوافر والوصول", "Availability & Access", "D08", "naii"),
      d("M12", "الجودة والتكامل", "Quality & Integration", "D09", "naii"),
      d("M13", "الاعتمادية", "Reliability", "D10", "naii"),
    ]},
    { ar: "التقنية والبنية", en: "Technology & Infrastructure", domains: [
      d("M14", "المعايير الفنية", "Technical Standards", "D11", "naii"),
      d("M15", "الإتاحة والمتابعة", "Availability & Monitoring", "D12", "naii"),
      d("M16", "المرونة التشغيلية", "Operational Resilience", "D13", "naii"),
    ]},
    { ar: "القدرات البشرية", en: "People & Skills", domains: [
      d("M17", "المواهب والفرق", "Talent & Teams", "D14", "naii"),
      d("M18", "التدريب ورفع المهارات", "Training & Upskilling", "D15", "naii"),
      d("M19", "الشراكات", "Partnerships", "D16", "adapted"),
      d("M20", "الاحتفاظ بالكفاءات", "Talent Retention", "D17", "naii"),
    ]},
    { ar: "الذكاء الاصطناعي التوليدي", en: "Generative AI", domains: [
      d("M21", "سياسة الاستخدام", "Usage Policy", null, "new"),
      d("M22", "الأدوات المعتمدة والتبنّي", "Approved Tools & Adoption", null, "new"),
    ]},
  ]},
  { ar: "القيمة والأثر", en: "Deliver", axes: [
    { ar: "التطبيقات", en: "Applications", domains: [
      d("M23", "التطوير والنشر", "Development & Deployment", "D18", "naii"),
      d("M24", "الخصوصية والأمن", "Privacy & Security", "D19", "naii"),
      d("M25", "التشغيل والمراقبة", "Operation & Monitoring", "D20", "naii"),
    ]},
    { ar: "الأثر", en: "Impact", domains: [
      d("M26", "كفاءة العمليات", "Operational Efficiency", "D21", "naii"),
      d("M27", "إنتاجية الموظفين", "Employee Productivity", "D22", "naii"),
      d("M28", "تجربة العميل والإيرادات", "Customer Experience & Revenue", "D23", "adapted"),
    ]},
  ]},
];
