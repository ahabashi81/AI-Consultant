// Nabeh AI Maturity Assessment. Structure follows common consulting maturity models (7 capabilities, 5 levels,
// current vs 12-month target per activity, plus importance). All wording is Nabeh's own.
export type Lang = "ar" | "en";
export type Txt = { ar: string; en: string };
export type Rec = Txt & { svc: Txt };
export type Activity = { code: string } & Txt;
export type Capability = { id: number; name: Txt; short: Txt; desc: Txt; color: string; activities: Activity[]; foundational: Rec[]; progressive: Rec[] };

const SVC = {
  readiness: { ar: "خدمة نبيه: تقييم النضج والجاهزية", en: "Nabeh service: AI Maturity & Readiness" },
  strategy: { ar: "خدمة نبيه: استراتيجية وخارطة حالات الاستخدام", en: "Nabeh service: AI Strategy & Use-Case Roadmap" },
  risk: { ar: "خدمة نبيه: تمكين إطار مخاطر الذكاء الاصطناعي", en: "Nabeh service: AI Risk Framework Enablement" },
  workshop: { ar: "ورشة نبيه للقيادة والتغيير", en: "Nabeh leadership & change workshop" },
  data: { ar: "خدمة نبيه: جاهزية البيانات للذكاء الاصطناعي", en: "Nabeh service: Data readiness for AI" },
  arch: { ar: "خدمة نبيه: هندسة حلول الذكاء الاصطناعي", en: "Nabeh service: AI solution architecture" },
};
const a = (code: string, ar: string, en: string): Activity => ({ code, ar, en });
const r = (ar: string, en: string, svc: Txt): Rec => ({ ar, en, svc });

export const LEVELS: { level: number; name: Txt; desc: Txt; color: string }[] = [
  { level: 1, name: { ar: "تخطيط", en: "Planning" }, color: "#E9853A", desc: { ar: "اهتمام ونقاش أولي، دون مبادرات فعلية.", en: "Interest and early discussion, no real initiatives." } },
  { level: 2, name: { ar: "تجريب", en: "Experimenting" }, color: "#E8B931", desc: { ar: "تجارب ومشاريع تجريبية محدودة.", en: "Limited trials and pilot projects." } },
  { level: 3, name: { ar: "استقرار", en: "Stabilizing" }, color: "#3FB27F", desc: { ar: "ممارسات موثقة وحلول في الإنتاج.", en: "Documented practices and solutions in production." } },
  { level: 4, name: { ar: "توسّع", en: "Scaling" }, color: "#3E8EDE", desc: { ar: "تطبيق واسع عبر الجهة بعائد مُقاس.", en: "Broad use across the entity with measured returns." } },
  { level: 5, name: { ar: "ريادة", en: "Leading" }, color: "#7A5CF0", desc: { ar: "الذكاء الاصطناعي ميزة تنافسية ومصدر ابتكار.", en: "AI is a competitive edge and source of innovation." } },
];
export const NOT_EXIST: Txt = { ar: "غير موجود", en: "Does not exist" };

export const CAPS: Capability[] = [
  { id: 1, color: "#382E68", name: { ar: "الاستراتيجية", en: "AI strategy" }, short: { ar: "الاستراتيجية", en: "Strategy" },
    desc: { ar: "إعداد استراتيجية للذكاء الاصطناعي وتنفيذها، متوافقة مع استراتيجية الجهة وطموحها.", en: "Develop and execute an AI strategy aligned with the entity's business strategy and ambition." },
    activities: [a("S1", "رصد اتجاهات الذكاء الاصطناعي وتفسيرها", "Monitor and interpret AI trends"), a("S2", "صياغة رؤية الذكاء الاصطناعي واعتمادها", "Define and endorse the AI vision"), a("S3", "إعداد الاستراتيجية وتحديثها دوريًا", "Develop and refresh the AI strategy"), a("S4", "خارطة طريق مرتبطة بالميزانية", "Budgeted AI roadmap")],
    foundational: [r("الانتقال من رؤية تقنية إلى رؤية مرتبطة بأهداف الجهة", "Move from a technical view to a business-aligned vision", SVC.strategy), r("إعداد استراتيجية ذكاء اصطناعي معتمدة من الإدارة العليا", "Develop an AI strategy endorsed by top management", SVC.readiness)],
    progressive: [r("ترسيخ الذكاء الاصطناعي في ثقافة الجهة وقراراتها", "Embed AI in the entity's culture and decisions", SVC.workshop), r("استراتيجية مرنة تُراجع كل 6 أشهر", "Adaptive strategy reviewed every 6 months", SVC.strategy)] },
  { id: 2, color: "#4B3F8F", name: { ar: "القيمة وحالات الاستخدام", en: "AI value" }, short: { ar: "القيمة", en: "Value" },
    desc: { ar: "تحقيق قيمة من الذكاء الاصطناعي عبر تحديد حالات الاستخدام وترتيب أولوياتها وإدارتها كمحفظة.", en: "Deliver business value by identifying, prioritizing and managing a portfolio of AI use cases." },
    activities: [a("V1", "إدارة محفظة حالات الاستخدام", "Manage the AI use-case portfolio"), a("V2", "تحديد الأولويات حسب العائد والجدوى", "Prioritize by value and feasibility"), a("V3", "قياس القيمة المحققة", "Measure realized value")],
    foundational: [r("إطار لترتيب أولويات حالات الاستخدام", "Set up a use-case prioritization framework", SVC.strategy), r("محفظة حالات استخدام مرتبطة باستراتيجية الجهة", "Build a portfolio aligned with the strategy", SVC.strategy)],
    progressive: [r("إدارة المحفظة بأسلوب مرن ومراجعة ربع سنوية", "Run the portfolio in an agile way with quarterly reviews", SVC.readiness), r("مؤشرات أداء لقياس العائد لكل حالة", "KPIs to track the return of each use case", SVC.strategy)] },
  { id: 3, color: "#5D4FC0", name: { ar: "التنظيم ونموذج التشغيل", en: "AI organization" }, short: { ar: "التنظيم", en: "Organization" },
    desc: { ar: "بناء فريق للذكاء الاصطناعي ونموذج تشغيل وشبكة شراكات داخل الجهة وخارجها.", en: "Build AI teams, an operating model and partnerships inside and outside the entity." },
    activities: [a("O1", "فريق أو مركز تميّز للذكاء الاصطناعي", "AI team or center of excellence"), a("O2", "الشراكات والموردون", "Partners and vendors"), a("O3", "نموذج التشغيل الداخلي", "Internal operating model")],
    foundational: [r("تأسيس فريق ذكاء اصطناعي بأدوار واضحة", "Set up an AI team with clear roles", SVC.readiness), r("اختيار الشركاء والموردين بمعايير واضحة", "Select partners and vendors with clear criteria", SVC.strategy)],
    progressive: [r("نموذج تشغيل مستهدف للذكاء الاصطناعي على مستوى الجهة", "Entity-wide target operating model for AI", SVC.strategy), r("منظومة شراكات مع جامعات وشركات ناشئة", "Partnership ecosystem with universities and startups", SVC.workshop)] },
  { id: 4, color: "#6A55E8", name: { ar: "الأفراد والثقافة", en: "AI people & culture" }, short: { ar: "الأفراد", en: "People" },
    desc: { ar: "نشر المعرفة بالذكاء الاصطناعي وبناء المهارات وإدارة التغيير وثقافة الابتكار.", en: "Build AI literacy, skills, change management and a culture of innovation." },
    activities: [a("P1", "الوعي والتدريب", "AI literacy and training"), a("P2", "الأدوار والمهارات", "AI roles and skills"), a("P3", "إدارة التغيير", "Change management")],
    foundational: [r("برنامج توعية وتدريب للموظفين والقيادات", "AI literacy program for staff and leaders", SVC.workshop), r("خطة لإدارة التغيير المرتبط بالذكاء الاصطناعي", "AI change management plan", SVC.workshop)],
    progressive: [r("ثقافة تعلّم مستمر وتجربة آمنة", "Culture of continuous learning and safe experimentation", SVC.workshop), r("تخطيط أثر الذكاء الاصطناعي على القوى العاملة", "Plan AI's impact on the workforce", SVC.strategy)] },
  { id: 5, color: "#6A85FF", name: { ar: "الحوكمة والمخاطر والأخلاقيات", en: "AI governance & risk" }, short: { ar: "الحوكمة", en: "Governance" },
    desc: { ar: "حوكمة الذكاء الاصطناعي وإدارة مخاطره عبر سياسات ومعايير للاستخدام المسؤول والممتثل.", en: "Govern AI and manage its risks through policies and standards for responsible, compliant use." },
    activities: [a("G1", "السياسات والضوابط", "Policies and controls"), a("G2", "الأدوار واللجان", "Governance roles and committees"), a("G3", "الامتثال والمخاطر والأخلاقيات", "Compliance, risk and ethics")],
    foundational: [r("سياسة استخدام الذكاء الاصطناعي ولجنة حوكمة", "AI usage policy and governance committee", SVC.risk), r("رفع الوعي بالسياسات والالتزام بها", "Raise awareness of and adherence to policies", SVC.risk)],
    progressive: [r("حوكمة تتوسع مع حالات الاستخدام", "Governance that scales with use cases", SVC.risk), r("إطار مخاطر متوافق مع الأنظمة السعودية", "Risk framework aligned with Saudi regulations", SVC.risk)] },
  { id: 6, color: "#4A9BE8", name: { ar: "التقنية والهندسة", en: "AI engineering" }, short: { ar: "التقنية", en: "Technology" },
    desc: { ar: "تصميم حلول الذكاء الاصطناعي وتطويرها وتشغيلها على منصة موثوقة وقابلة للتوسع.", en: "Design, build and run AI solutions on a reliable, scalable platform." },
    activities: [a("T1", "تصميم الحلول وهندستها", "Design and architect AI"), a("T2", "التطوير والاختبار والتكامل", "Develop, test and integrate AI"), a("T3", "النشر والتشغيل والتوسّع", "Deploy, operate and scale AI"), a("T4", "المنصة والبنية التحتية", "AI platform and infrastructure")],
    foundational: [r("ممارسات هندسية موحدة لحلول الذكاء الاصطناعي", "Standard engineering practices for AI", SVC.arch), r("بناء مهارات الفريق التقني", "Build the technical team's skills", SVC.workshop)],
    progressive: [r("منصة موحدة للتشغيل والمراقبة (MLOps)", "Unified platform for operations and monitoring (MLOps)", SVC.arch), r("ممارسات مرنة لابتكار الحلول", "Agile practices for AI innovation", SVC.arch)] },
  { id: 7, color: "#38B2C9", name: { ar: "البيانات", en: "AI data" }, short: { ar: "البيانات", en: "Data" },
    desc: { ar: "إعداد البيانات وإدارة جودتها وإتاحتها واستخدامها للذكاء الاصطناعي.", en: "Prepare data and manage its quality, access and use for AI." },
    activities: [a("D1", "جمع البيانات وتجهيزها", "Acquire and prepare data"), a("D2", "حوكمة البيانات وجودتها", "Govern data and its quality"), a("D3", "تحليل البيانات وإتاحتها", "Analyze and share data")],
    foundational: [r("إدارة بيانات جاهزة للذكاء الاصطناعي", "AI-ready data management", SVC.data), r("توسيع حوكمة البيانات لتشمل الذكاء الاصطناعي", "Extend data governance to AI", SVC.data)],
    progressive: [r("منصة بيانات آمنة وموثوقة", "Secure, reliable data platform", SVC.arch), r("منظومة بيانات مرنة مع الشركاء", "Adaptive data ecosystem with partners", SVC.data)] },
];

export const ALL_ACTIVITIES = CAPS.flatMap((c) => c.activities.map((x) => x.code));

export type Ans = { current: number | null; target: number | null; importance: number | null };
export type CapRes = { cap: Capability; current: number | null; target: number | null; gap: number | null; answered: number; total: number };

const avg = (xs: number[]) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null);
// "Does not exist" is stored as 0 and counts as 0 in the average.
export function computeMaturity(ans: Map<string, Ans>) {
  const caps: CapRes[] = CAPS.map((cap) => {
    const rows = cap.activities.map((x) => ans.get(x.code)).filter((x): x is Ans => !!x && x.current !== null);
    const current = avg(rows.map((x) => x.current as number));
    const target = avg(rows.filter((x) => x.target !== null).map((x) => x.target as number));
    return { cap, current, target, gap: current !== null && target !== null ? target - current : null, answered: rows.length, total: cap.activities.length };
  });
  const done = caps.filter((c) => c.current !== null);
  const current = avg(done.map((c) => c.current as number));
  const target = avg(done.filter((c) => c.target !== null).map((c) => c.target as number));
  return { caps, current, target, gap: current !== null && target !== null ? target - current : null, answered: caps.reduce((s, c) => s + c.answered, 0), total: ALL_ACTIVITIES.length };
}

export const levelOf = (v: number | null) => (v === null ? null : LEVELS[Math.min(4, Math.max(0, Math.ceil(v) - 1))]);
export const f1 = (v: number | null) => (v === null ? "—" : v.toFixed(1));

export const UI = {
  ar: {
    eyebrow: "نبيه · وحدة استشارات الذكاء الاصطناعي", title: "تقييم نبيه لنضج الذكاء الاصطناعي", switch: "English",
    lead: "يقيس أين تقف الجهة اليوم في 7 قدرات للذكاء الاصطناعي، وأين تريد أن تكون بعد 12 شهرًا، وما الفجوة بينهما. للشركات والمنظمات والجهات الحكومية.",
    how: ["تقيّم الجهة كل نشاط: مستواه الحالي، والمستوى المستهدف بعد 12 شهرًا، وأهميته.", "يحسب التقييم النضج الحالي والمستهدف والفجوة لكل قدرة.", "تحصل الجهة على توصيات تأسيسية ومتقدمة لكل قدرة."],
    levels: "مستويات النضج", start: "ابدأ التقييم", prev: "التقييمات السابقة", center: ["نضج", "الذكاء الاصطناعي"],
    caps: "القدرات السبع", activities: "أنشطة", answered: "نشاطًا مُقيّمًا", edit: "تعديل الإدخال", results: "النتائج",
    entity: "اسم الجهة", entityPh: "اكتب اسم الجهة", cycle: "الدورة", create: "ابدأ ←", newTitle: "تقييم جديد",
    entryHelp: "لكل نشاط اختر: المستوى الحالي، والمستوى المستهدف بعد 12 شهرًا، ومدى أهميته للجهة. اختر «غير موجود» إذا لم يبدأ النشاط بعد.",
    scale: "المستويات: 1 تخطيط · 2 تجريب · 3 استقرار · 4 توسّع · 5 ريادة | الأهمية: 1 غير مهم ... 5 مهم جدًا",
    current: "المستوى الحالي", target: "المستهدف بعد 12 شهرًا", importance: "الأهمية", gap: "الفجوة",
    save: "حفظ", saved: "✓ تم الحفظ", next: "التالي", showResults: "عرض النتائج", progress: "التقدّم",
    overall: "نضج الجهة الإجمالي", overallSub: "المستوى الحالي مقابل المستهدف بعد 12 شهرًا، من 0 إلى 5.", overallGap: "الفجوة الإجمالية",
    byCap: "النضج حسب القدرة", byCapSub: "كم تبعد الجهة عن هدفها في كل قدرة.", bigGap: "الأحمر = فجوة كبيرة (1.5 أو أكثر)",
    capability: "القدرة", foundational: "توصيات تأسيسية", progressive: "توصيات متقدمة", noData: "لم يُقيَّم بعد.",
    curLevel: "المستوى الحالي", back: "تقييم النضج",
  },
  en: {
    eyebrow: "Nabeh · AI Consulting Unit", title: "Nabeh AI Maturity Assessment", switch: "عربي",
    lead: "Measures where an entity stands today across 7 AI capabilities, where it wants to be in 12 months, and the gap between them. For companies, organizations and government entities.",
    how: ["The entity rates each activity: current level, 12-month target and importance.", "The assessment calculates current maturity, target and gap for each capability.", "The entity receives foundational and progressive recommendations for each capability."],
    levels: "Maturity levels", start: "Start an assessment", prev: "Previous assessments", center: ["AI", "Maturity"],
    caps: "Seven capabilities", activities: "activities", answered: "activities rated", edit: "Edit input", results: "Results",
    entity: "Entity name", entityPh: "Type the entity name", cycle: "Cycle", create: "Start →", newTitle: "New assessment",
    entryHelp: "For each activity choose the current level, the target level in 12 months, and how important it is. Choose “Does not exist” if the activity has not started.",
    scale: "Levels: 1 Planning · 2 Experimenting · 3 Stabilizing · 4 Scaling · 5 Leading | Importance: 1 not important ... 5 very important",
    current: "Current level", target: "Target in 12 months", importance: "Importance", gap: "Gap",
    save: "Save", saved: "✓ Saved", next: "Next", showResults: "Show results", progress: "Progress",
    overall: "Overall maturity", overallSub: "Current level vs 12-month target, on a 0–5 scale.", overallGap: "Overall gap",
    byCap: "Maturity by capability", byCapSub: "How far the entity is from its target in each capability.", bigGap: "Red = large gap (1.5 or more)",
    capability: "Capability", foundational: "Foundational recommendations", progressive: "Progressive recommendations", noData: "Not rated yet.",
    curLevel: "Current level", back: "Maturity assessment",
  },
};
