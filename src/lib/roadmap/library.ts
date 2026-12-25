// Initiative library for the AI Roadmap Builder. Works for any entity, government or private.
// The initiatives, their suggested scores, durations, owners and KPIs, and the link to a NAII domain are Nabeh's own
// suggestions for the consultant to review. They are not quoted from a published source.
export type Lang = "ar" | "en";
export type Txt = { ar: string; en: string };
export type SectorKey = "gov" | "semi" | "bank" | "health" | "telecom" | "energy" | "edu" | "retail" | "other";

export const SECTORS: { key: SectorKey; name: Txt; gov: boolean }[] = [
  { key: "gov", name: { ar: "حكومي", en: "Government" }, gov: true },
  { key: "semi", name: { ar: "شبه حكومي", en: "Semi-government" }, gov: true },
  { key: "bank", name: { ar: "البنوك والتأمين", en: "Banking and insurance" }, gov: false },
  { key: "health", name: { ar: "الصحة", en: "Healthcare" }, gov: false },
  { key: "telecom", name: { ar: "الاتصالات والتقنية", en: "Telecom and technology" }, gov: false },
  { key: "energy", name: { ar: "الطاقة والصناعة", en: "Energy and industry" }, gov: false },
  { key: "edu", name: { ar: "التعليم", en: "Education" }, gov: false },
  { key: "retail", name: { ar: "التجزئة والخدمات", en: "Retail and services" }, gov: false },
  { key: "other", name: { ar: "قطاع آخر", en: "Other" }, gov: false },
];
export const isGov = (s: string) => SECTORS.find((x) => x.key === s)?.gov ?? false;

export const GOALS: { key: string; name: Txt }[] = [
  { key: "service", name: { ar: "تحسين الخدمة المقدمة", en: "Better services" } },
  { key: "efficiency", name: { ar: "رفع كفاءة العمليات", en: "More efficient operations" } },
  { key: "cost", name: { ar: "خفض التكاليف", en: "Lower costs" } },
  { key: "decisions", name: { ar: "دعم القرار بالبيانات", en: "Data-driven decisions" } },
  { key: "risk", name: { ar: "تقليل المخاطر", en: "Lower risk" } },
  { key: "naii", name: { ar: "رفع نتيجة المؤشر الوطني", en: "Higher NAII score" } },
  { key: "revenue", name: { ar: "زيادة الإيرادات", en: "Higher revenue" } },
];

// NAII axes and domains (SDAIA). `pillar` is used for the overall score, which averages the three pillars.
export const NAII_AXES: { id: number; pillar: number; color: string; name: Txt; domains: string[] }[] = [
  { id: 1, pillar: 1, color: "#382E68", name: { ar: "الاستراتيجية", en: "Strategy" }, domains: ["D01", "D02", "D03"] },
  { id: 2, pillar: 1, color: "#6A85FF", name: { ar: "الحوكمة", en: "Governance" }, domains: ["D04", "D05", "D06", "D07"] },
  { id: 3, pillar: 2, color: "#38B2C9", name: { ar: "البيانات", en: "Data" }, domains: ["D08", "D09", "D10"] },
  { id: 4, pillar: 2, color: "#4A9BE8", name: { ar: "البنية التحتية", en: "Infrastructure" }, domains: ["D11", "D12", "D13"] },
  { id: 5, pillar: 2, color: "#6A55E8", name: { ar: "القدرات البشرية", en: "Human Capabilities" }, domains: ["D14", "D15", "D16", "D17"] },
  { id: 6, pillar: 3, color: "#5D4FC0", name: { ar: "التطبيقات", en: "Applications" }, domains: ["D18", "D19", "D20"] },
  { id: 7, pillar: 3, color: "#4B3F8F", name: { ar: "الأثر", en: "Impact" }, domains: ["D21", "D22", "D23"] },
];
export const DOMAINS: Record<string, Txt> = {
  D01: { ar: "التخطيط والأداء", en: "Planning and Performance" }, D02: { ar: "المبادرات", en: "Initiatives" }, D03: { ar: "الميزانية", en: "Budget" },
  D04: { ar: "الأطر والسياسات", en: "Frameworks and Policies" }, D05: { ar: "التمكين التنظيمي", en: "Regulatory Enablement" },
  D06: { ar: "الموثوقية والسلامة", en: "Reliability and Safety" }, D07: { ar: "الامتثال التنظيمي", en: "Regulatory Compliance" },
  D08: { ar: "التوافر والوصول", en: "Availability and Accessibility" }, D09: { ar: "الجودة والتكامل", en: "Quality and Integration" }, D10: { ar: "الاعتمادية", en: "Reliability" },
  D11: { ar: "المعايير الفنية", en: "Technical Standards" }, D12: { ar: "الإتاحة والمتابعة", en: "Availability and Monitoring" }, D13: { ar: "المرونة التشغيلية", en: "Operational Resilience" },
  D14: { ar: "العدد والتنوع", en: "Headcount and Diversity" }, D15: { ar: "التطوير المهني", en: "Professional Development" },
  D16: { ar: "التعاون الأكاديمي", en: "Academic Collaboration" }, D17: { ar: "الاستقرار الوظيفي", en: "Job Stability" },
  D18: { ar: "التطوير والنشر", en: "Development and Deployment" }, D19: { ar: "الخصوصية والأمن", en: "Privacy and Security" }, D20: { ar: "التشغيل والإدارة", en: "Operation and Management" },
  D21: { ar: "كفاءة العمليات", en: "Operational Efficiency" }, D22: { ar: "إنتاجية الموظفين", en: "Employee Productivity" }, D23: { ar: "جودة وتحسين الخدمات", en: "Service Quality and Improvement" },
};

// Pages about each reference (not the original documents).
export const REFERENCES: { name: Txt; url: string; gov: boolean }[] = [
  { name: { ar: "المؤشر الوطني للذكاء الاصطناعي NAII", en: "National AI Index (NAII)" }, url: "https://sabq.org/article/nbgCh-A", gov: true },
  { name: { ar: "الإطار الوطني لإدارة مخاطر الذكاء الاصطناعي", en: "National AI Risk Management Framework" }, url: "https://www.arabnews.com/article/saudi-arabia-strengthens-ai-governance-with-unified-risk-framework-3003753", gov: false },
  { name: { ar: "دليل الذكاء الاصطناعي التوليدي للجهات الحكومية", en: "Generative AI guidelines for government entities" }, url: "https://digitalpolicyalert.org/event/17277-published-sdaia-generative-artificial-intelligence-guidelines-for-optimal-adoption-in-government-entities", gov: true },
  { name: { ar: "المؤشر الوطني للبيانات", en: "National Data Index" }, url: "https://www.deloitte.com/middle-east/en/services/risk-advisory/perspectives/national-data-index.html", gov: true },
];

/** cap: capability id in the maturity model, or 0 for a use case. scores: impact, effort, data readiness, risk (1-5). dur: quarters. */
export type LibItem = { id: number; cap: number; domain: string; name: Txt; owner: Txt; kpi: Txt; scores: [number, number, number, number]; dur: number; after: number[]; sectors?: SectorKey[] };

const O = {
  top: { ar: "الإدارة العليا", en: "Top management" }, strategy: { ar: "إدارة الاستراتيجية", en: "Strategy" }, ai: { ar: "مكتب الذكاء الاصطناعي", en: "AI office" },
  hr: { ar: "الموارد البشرية", en: "Human resources" }, gov: { ar: "إدارة الحوكمة", en: "Governance" }, risk: { ar: "إدارة المخاطر", en: "Risk" },
  data: { ar: "مكتب البيانات", en: "Data office" }, it: { ar: "تقنية المعلومات", en: "IT" }, finance: { ar: "الإدارة المالية", en: "Finance" },
  service: { ar: "خدمة العملاء والمستفيدين", en: "Customer service" }, ops: { ar: "إدارة العمليات", en: "Operations" }, admin: { ar: "الاتصالات الإدارية", en: "Administration" },
  medical: { ar: "الإدارة الطبية", en: "Medical affairs" }, academic: { ar: "الشؤون الأكاديمية", en: "Academic affairs" }, sales: { ar: "المبيعات والتسويق", en: "Sales and marketing" },
};
const i = (id: number, cap: number, domain: string, ar: string, en: string, owner: Txt, kpiAr: string, kpiEn: string, scores: LibItem["scores"], dur: number, after: number[] = [], sectors?: SectorKey[]): LibItem =>
  ({ id, cap, domain, name: { ar, en }, owner, kpi: { ar: kpiAr, en: kpiEn }, scores, dur, after, sectors });
const PUBLIC: SectorKey[] = ["gov", "semi"];

// Order matters inside each capability: the first items are the ones suggested first.
export const LIBRARY: LibItem[] = [
  i(1, 1, "D01", "استراتيجية الذكاء الاصطناعي واعتمادها", "AI strategy, approved", O.strategy, "استراتيجية معتمدة من الإدارة العليا", "Strategy approved by top management", [4, 3, 5, 1], 1),
  i(2, 1, "D03", "ربط الخارطة بالميزانية ومراجعتها كل ربع", "Budgeted roadmap, reviewed quarterly", O.finance, "نسبة المبادرات التي لها ميزانية معتمدة", "Share of initiatives with an approved budget", [3, 2, 4, 1], 1, [1]),
  i(3, 2, "D02", "محفظة حالات الاستخدام وترتيب أولوياتها", "Prioritized use-case portfolio", O.ai, "عدد حالات الاستخدام المقيّمة والمرتبة", "Number of use cases assessed and ranked", [4, 2, 4, 1], 1, [5]),
  i(4, 2, "D21", "قياس القيمة المحققة من كل حالة", "Benefits tracking per use case", O.ai, "نسبة الحالات التي لها عائد مُقاس", "Share of use cases with a measured return", [3, 2, 3, 1], 1, [3]),
  i(5, 3, "D05", "تأسيس مكتب الذكاء الاصطناعي", "AI office set up", O.top, "مدير معيّن وأدوار معتمدة", "Head appointed and roles approved", [4, 3, 5, 2], 1),
  i(6, 3, "D16", "شراكات مع الجامعات والموردين", "University and vendor partnerships", O.ai, "عدد الشراكات الفعّالة", "Number of active partnerships", [3, 3, 4, 2], 2, [5]),
  i(7, 4, "D15", "برنامج توعية للقيادات والموظفين", "AI awareness for leaders and staff", O.hr, "نسبة الموظفين الذين أكملوا التدريب", "Share of staff who completed training", [4, 2, 5, 1], 2, [10]),
  i(8, 4, "D15", "تدريب متخصص للفريق التقني", "Specialist training for the technical team", O.hr, "عدد الموظفين المؤهلين تقنيًا", "Number of technically certified staff", [3, 3, 4, 1], 2),
  i(9, 4, "D14", "خطة الأدوار والمهارات وإدارة التغيير", "Roles, skills and change plan", O.hr, "نسبة الأدوار المطلوبة التي تم شغلها", "Share of required roles filled", [3, 3, 4, 1], 1, [5]),
  i(10, 5, "D04", "سياسة الاستخدام ولجنة الحوكمة", "AI usage policy and governance committee", O.gov, "سياسة معتمدة ولجنة تجتمع بانتظام", "Policy approved and committee meeting regularly", [4, 2, 5, 1], 1),
  i(11, 5, "D06", "تقييم مخاطر أنظمة الذكاء الاصطناعي", "AI risk assessment", O.risk, "نسبة الأنظمة التي قُيّمت قبل إطلاقها", "Share of systems assessed before launch", [4, 2, 4, 1], 1, [10]),
  i(12, 5, "D07", "ضوابط استخدام الذكاء الاصطناعي التوليدي", "Generative AI controls", O.gov, "نسبة الإدارات الملتزمة بالضوابط", "Share of departments following the controls", [3, 2, 4, 1], 1, [10]),
  i(13, 5, "D07", "تجهيز أدلة المؤشر الوطني للذكاء الاصطناعي", "NAII evidence readiness", O.gov, "نسبة أسئلة المؤشر التي لها دليل", "Share of NAII questions with evidence", [3, 2, 4, 1], 2, [10], PUBLIC),
  i(14, 7, "D08", "حصر البيانات وتصنيفها", "Data inventory and classification", O.data, "نسبة الإدارات التي حُصرت بياناتها", "Share of departments with data inventoried", [4, 4, 3, 1], 2),
  i(15, 7, "D09", "رفع جودة البيانات لحالات الاستخدام المختارة", "Data quality for selected use cases", O.data, "نسبة دقة البيانات واكتمالها", "Data accuracy and completeness rate", [4, 4, 2, 1], 2, [14]),
  i(16, 7, "D08", "إتاحة البيانات بين الإدارات", "Data sharing across departments", O.data, "عدد مجموعات البيانات المتاحة", "Number of datasets shared", [3, 3, 2, 2], 2, [14]),
  i(17, 6, "D12", "بيئة تشغيل معتمدة وآمنة", "Approved, secure AI environment", O.it, "بيئة جاهزة ومعتمدة أمنيًا", "Environment ready and security-approved", [4, 4, 4, 3], 1, [10]),
  i(18, 6, "D20", "مراقبة أداء الأنظمة بعد إطلاقها", "Monitoring systems in operation", O.it, "نسبة الأنظمة المراقبة", "Share of systems monitored", [3, 3, 3, 1], 2, [17]),
  // Use cases for any sector
  i(19, 0, "D22", "مساعد معرفي للموظفين", "Staff knowledge assistant", O.it, "الوقت الموفّر لكل موظف", "Time saved per employee", [4, 3, 4, 2], 1, [17]),
  i(20, 0, "D23", "مساعد خدمة العملاء والمستفيدين (تجربة أولى)", "Customer service assistant (pilot)", O.service, "نسبة الاستفسارات المحلولة آليًا", "Share of enquiries resolved automatically", [5, 4, 3, 4], 1, [17, 11]),
  i(21, 0, "D21", "تلخيص المعاملات وتوجيهها", "Correspondence summary and routing", O.admin, "زمن توجيه المعاملة", "Time to route a request", [4, 3, 3, 3], 2, [17]),
  i(22, 0, "D21", "استخراج البيانات من الوثائق", "Document data extraction", O.ops, "زمن معالجة الوثيقة", "Document processing time", [4, 3, 3, 2], 2, [17]),
  i(23, 0, "D23", "التنبؤ بالطلب على الخدمات", "Service demand forecasting", O.ops, "دقة التوقع مقابل الطلب الفعلي", "Forecast accuracy against actual demand", [3, 5, 2, 3], 2, [15]),
  i(24, 0, "D21", "كشف الحالات غير المعتادة في الصرف", "Unusual spending detection", O.finance, "عدد الحالات المكتشفة والمؤكدة", "Number of confirmed cases found", [4, 4, 2, 3], 2, [14, 17]),
  i(25, 0, "D23", "تحليل آراء العملاء والمستفيدين", "Customer feedback analysis", O.service, "نسبة الآراء التي حُللت وعولجت", "Share of feedback analyzed and acted on", [3, 2, 3, 2], 1, [17]),
  // Sector use cases
  i(26, 0, "D23", "دعم مراجعة طلبات التراخيص والخدمات", "Licence and service application review support", O.ops, "زمن إنجاز الطلب", "Application turnaround time", [5, 4, 3, 4], 2, [17, 11], PUBLIC),
  i(27, 0, "D21", "مساعد إعداد كراسات الشروط والمنافسات", "Tender document drafting assistant", O.finance, "زمن إعداد الكراسة", "Time to prepare a tender", [3, 3, 4, 3], 1, [17], PUBLIC),
  i(28, 0, "D21", "كشف الاحتيال في العمليات", "Transaction fraud detection", O.risk, "نسبة الاحتيال المكتشف قبل الخسارة", "Share of fraud stopped before loss", [5, 4, 4, 4], 2, [14, 17, 11], ["bank"]),
  i(29, 0, "D21", "دعم مراجعة ملفات الائتمان والمطالبات", "Credit and claims file review support", O.ops, "زمن مراجعة الملف", "File review time", [4, 4, 4, 4], 2, [17, 11], ["bank"]),
  i(30, 0, "D23", "توقع التغيّب عن المواعيد", "Missed appointment prediction", O.medical, "نسبة التغيّب عن المواعيد", "Missed appointment rate", [4, 3, 4, 2], 2, [14, 17], ["health"]),
  i(31, 0, "D22", "تلخيص الملاحظات الطبية بمراجعة الطبيب", "Clinical note summaries, reviewed by a clinician", O.medical, "وقت التوثيق لكل زيارة", "Documentation time per visit", [5, 4, 3, 5], 2, [17, 11], ["health"]),
  i(32, 0, "D21", "التنبؤ بأعطال الشبكة", "Network fault prediction", O.ops, "عدد ساعات الانقطاع", "Outage hours", [5, 4, 4, 3], 2, [14, 17], ["telecom"]),
  i(33, 0, "D23", "توقع مغادرة العملاء", "Customer churn prediction", O.sales, "نسبة العملاء المغادرين", "Customer churn rate", [4, 3, 4, 3], 2, [14, 17], ["telecom"]),
  i(34, 0, "D21", "الصيانة التنبؤية للمعدات", "Predictive maintenance", O.ops, "عدد ساعات التوقف غير المخطط", "Unplanned downtime hours", [5, 4, 3, 3], 2, [14, 17], ["energy"]),
  i(35, 0, "D21", "الفحص البصري للجودة أو السلامة", "Visual quality or safety inspection", O.ops, "نسبة العيوب أو المخالفات المكتشفة", "Share of defects or violations found", [4, 4, 3, 3], 2, [17], ["energy"]),
  i(36, 0, "D23", "الاكتشاف المبكر للطلاب المحتاجين للدعم", "Early identification of students who need support", O.academic, "نسبة الطلاب الذين تحسّن أداؤهم", "Share of supported students who improved", [5, 4, 3, 4], 2, [14, 17, 11], ["edu"]),
  i(37, 0, "D22", "مساعد إعداد المحتوى التعليمي", "Teaching content assistant", O.academic, "الوقت الموفّر في إعداد الدروس", "Lesson preparation time saved", [4, 2, 4, 2], 1, [17], ["edu"]),
  i(38, 0, "D21", "توقع الطلب وإدارة المخزون", "Demand and inventory forecasting", O.ops, "نسبة نفاد المخزون", "Out-of-stock rate", [5, 4, 4, 2], 2, [14, 17], ["retail"]),
  i(39, 0, "D23", "توصيات المنتجات والعروض", "Product and offer recommendations", O.sales, "نسبة المبيعات من التوصيات", "Share of sales from recommendations", [4, 3, 4, 2], 2, [14, 17], ["retail"]),
];
export const libFor = (sector: string) => LIBRARY.filter((x) => !x.sectors || x.sectors.includes(sector as SectorKey));
