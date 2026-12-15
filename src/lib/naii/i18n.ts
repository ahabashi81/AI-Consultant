// Bilingual labels for the NAII framework. Arabic comes from framework.json (SDAIA annex);
// English follows SDAIA's English NAII framework figure ("Directions / Enablers / Outputs") and adoption-level table.
export type Lang = "ar" | "en";

export const PILLAR_EN: Record<string, string> = { "التوجهات": "Directions", "الممكنات": "Enablers", "المخرجات": "Outputs" };
export const AXIS_EN: Record<string, string> = {
  "الاستراتيجية": "Strategy", "الحوكمة": "Governance", "البيانات": "Data", "البنية التحتية": "Infrastructure",
  "القدرات البشرية": "Human Capabilities", "التطبيقات": "Applications", "الأثر": "Impact",
};
export const DOMAIN_EN: Record<string, string> = {
  D01: "Planning and Performance", D02: "Initiatives", D03: "Budget",
  D04: "Frameworks and Policies", D05: "Regulatory Enablement", D06: "Reliability and Safety", D07: "Regulatory Compliance",
  D08: "Availability and Accessibility", D09: "Quality and Integration", D10: "Reliability",
  D11: "Technical Standards", D12: "Availability and Monitoring", D13: "Operational Resilience",
  D14: "Headcount and Diversity", D15: "Professional Development", D16: "Academic Collaboration", D17: "Job Stability",
  D18: "Development and Deployment", D19: "Privacy and Security", D20: "Operation and Management",
  D21: "Operational Efficiency", D22: "Employee Productivity", D23: "Service Quality and Improvement",
};
export const LEVEL_EN: { name: string; description: string; goal: string }[] = [
  { name: "Absence of Capabilities", description: "AI has not yet been established within the organization. No efforts or capabilities exist in this field.", goal: "N/A" },
  { name: "Establishing", description: "The organization recognizes the importance of AI. Limited initiatives or pilot projects are being built without a clear organizational structure or comprehensive integration.", goal: "Raise awareness and initiate practical experimentation." },
  { name: "Activated", description: "Regulatory frameworks, strategies and AI governance mechanisms have been activated. Initial implementation begins across several departments with emerging measurement practices.", goal: "Build capabilities and conduct controlled experiments." },
  { name: "Managed", description: "AI is integrated into operations and enterprise decision-making. Strategy, infrastructure and skills are aligned, with adoption guided by performance indicators and governance.", goal: "Achieve comprehensive integration at the organizational level." },
  { name: "Excellence", description: "AI drives strategic transformation, enables digital services and delivers tangible impact. Initiatives are expanded in scope and evaluated periodically.", goal: "Achieve strategic alignment and maximize value." },
  { name: "Pioneer", description: "The organization leads the national landscape in AI maturity, demonstrating advanced adoption, continuous innovation and measurable impact.", goal: "National leadership and sustainable enterprise innovation." },
];

export const T = {
  ar: {
    eyebrow: "المؤشر الوطني للذكاء الاصطناعي · سدايا",
    title: "المؤشر الوطني للذكاء الاصطناعي (NAII)",
    lead: "أداة من الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) لقياس مستوى تبنّي الجهات الحكومية للذكاء الاصطناعي. يقيس المؤشر الجهة على 3 ركائز و7 محاور و23 مجالاً، ثم يضعها في أحد مستويات التبنّي الستة.",
    stats: ["ركائز", "محاور", "مجالاً", "سؤالاً", "مستويات"],
    frameTitle: "إطار عمل المؤشر",
    levelsTitle: "مستويات قياس التبنّي",
    rowLevel: "مستوى التبنّي", rowScore: "الدرجة", rowDesc: "الوصف", rowGoal: "الهدف",
    howTitle: "طريقة الاحتساب",
    how: ["كل سؤال من 0 إلى 5", "متوسط المجال", "متوسط المحور", "متوسط الركيزة", "النتيجة الإجمالية ← مستوى التبنّي"],
    start: "ابدأ تقييماً جديداً", prev: "التقييمات السابقة", none: "لا توجد تقييمات بعد.",
    source: "المصدر: وثيقة المؤشر الوطني للذكاء الاصطناعي وملحقها، سدايا، مايو 2025.",
    switch: "English", results: "النتائج",
  },
  en: {
    eyebrow: "National AI Index · SDAIA",
    title: "National AI Index (NAII)",
    lead: "A tool from the Saudi Data & AI Authority (SDAIA) that measures how far government entities have adopted AI. It scores an entity on 3 pillars, 7 axes and 23 domains, then places it on one of six adoption levels.",
    stats: ["pillars", "axes", "domains", "questions", "levels"],
    frameTitle: "Index framework",
    levelsTitle: "Adoption levels",
    rowLevel: "Adoption level", rowScore: "Score", rowDesc: "Description", rowGoal: "Purpose",
    howTitle: "How the score is calculated",
    how: ["Each question 0–5", "Domain average", "Axis average", "Pillar average", "Overall score → adoption level"],
    start: "Start a new assessment", prev: "Previous assessments", none: "No assessments yet.",
    source: "Source: National AI Index document and annex, SDAIA, May 2025.",
    switch: "عربي", results: "Results",
  },
};
