// Saudi target entities (provided by Nabeh, Dec 2026).
// Source files: Saudi_AI_Market_Target_Summary_2026.xlsx and Saudi_AI_Target_Entities_Directory_2026.xlsx

// included = false: excluded from the site (technology companies, cloud providers and systems integrators), per Nabeh, Dec 2026.

export const entityStats = [
 {
  "sector": "Government",
  "subcategory": "Ministries",
  "minCount": 25,
  "maxCount": 25,
  "source": "Council of Ministers / National Unified Portal",
  "url": "https://www.my.gov.sa",
  "included": true
 },
 {
  "sector": "Government",
  "subcategory": "Authorities, agencies, national centres and funds",
  "minCount": 120,
  "maxCount": 140,
  "source": "Digital Government Authority (DGA)",
  "url": "https://dga.gov.sa",
  "included": true
 },
 {
  "sector": "Semi-government & Vision 2030 projects",
  "subcategory": "PIF-owned companies",
  "minCount": 95,
  "maxCount": 103,
  "source": "Public Investment Fund (PIF)",
  "url": "https://www.pif.gov.sa",
  "included": true
 },
 {
  "sector": "Semi-government & Vision 2030 projects",
  "subcategory": "Giga-projects and their main companies",
  "minCount": 5,
  "maxCount": 5,
  "source": "Saudi Vision 2030",
  "url": "https://www.vision2030.gov.sa",
  "included": true
 },
 {
  "sector": "Banking & financial",
  "subcategory": "Local banks (11 conventional + 4 digital)",
  "minCount": 15,
  "maxCount": 15,
  "source": "Saudi Central Bank (SAMA)",
  "url": "https://www.sama.gov.sa",
  "included": true
 },
 {
  "sector": "Banking & financial",
  "subcategory": "Licensed foreign bank branches",
  "minCount": 24,
  "maxCount": 24,
  "source": "Saudi Central Bank (SAMA)",
  "url": "https://www.sama.gov.sa",
  "included": true
 },
 {
  "sector": "Banking & financial",
  "subcategory": "Insurance and reinsurance companies",
  "minCount": 26,
  "maxCount": 26,
  "source": "Insurance Authority (IA)",
  "url": "https://www.ia.gov.sa",
  "included": true
 },
 {
  "sector": "Banking & financial",
  "subcategory": "Licensed FinTech companies",
  "minCount": 220,
  "maxCount": 220,
  "source": "Fintech Saudi",
  "url": "https://fintechsaudi.com",
  "included": true
 },
 {
  "sector": "Telecom",
  "subcategory": "Telecom infrastructure operators and MVNOs",
  "minCount": 10,
  "maxCount": 12,
  "source": "Communications, Space & Technology Commission (CST)",
  "url": "https://www.cst.gov.sa",
  "included": true
 },
 {
  "sector": "Telecom",
  "subcategory": "All licensed and registered entities (telecom, technology, cloud, space)",
  "minCount": 1178,
  "maxCount": 1178,
  "source": "Communications, Space & Technology Commission (CST)",
  "url": "https://www.cst.gov.sa",
  "included": false
 },
 {
  "sector": "Large private sector",
  "subcategory": "Companies listed on the Main Market (TASI)",
  "minCount": 245,
  "maxCount": 273,
  "source": "Saudi Exchange",
  "url": "https://www.saudiexchange.sa",
  "included": true
 },
 {
  "sector": "Large private sector",
  "subcategory": "Companies listed on the Parallel Market (Nomu)",
  "minCount": 100,
  "maxCount": 100,
  "source": "Saudi Exchange",
  "url": "https://www.saudiexchange.sa",
  "included": true
 },
 {
  "sector": "Large private sector",
  "subcategory": "Major family groups and closed joint-stock companies (Tier-1)",
  "minCount": 100,
  "maxCount": 150,
  "source": "Ministry of Commerce (MC)",
  "url": "https://mc.gov.sa",
  "included": true
 }
];

export const samCore = [
 {
  "sector": "Government entities, authorities and funds",
  "minCount": 145,
  "maxCount": 165,
  "sources": "https://dga.gov.sa | https://www.my.gov.sa"
 },
 {
  "sector": "Semi-government and PIF-owned companies",
  "minCount": 100,
  "maxCount": 108,
  "sources": "https://www.pif.gov.sa | https://www.vision2030.gov.sa"
 },
 {
  "sector": "Major banking, financial and insurance entities",
  "minCount": 65,
  "maxCount": 65,
  "sources": "https://www.sama.gov.sa | https://www.ia.gov.sa"
 },
 {
  "sector": "Major telecom, technology and cloud providers",
  "minCount": 35,
  "maxCount": 45,
  "sources": "https://www.cst.gov.sa"
 },
 {
  "sector": "Large private companies (TASI + family groups)",
  "minCount": 300,
  "maxCount": 380,
  "sources": "https://www.saudiexchange.sa | https://mc.gov.sa"
 }
];

export const entities = [
 {
  "sector": "1. القطاع الحكومي",
  "name": "وزارة الداخلية (مركز المعلومات الوطني)",
  "classification": "وزارة",
  "domain": "الحكومة والخدمات الأمنية",
  "useCases": "أتمتة الخدمات، الهوية الرقمية، التحليل التنبؤي",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.moi.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "وزارة الصحة",
  "classification": "وزارة",
  "domain": "الرعاية الصحية",
  "useCases": "التشخيص الذكي، إدارة الموارد، وكلاء خدمة المرضى",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.moh.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "وزارة العدل",
  "classification": "وزارة",
  "domain": "العدل والقضاء",
  "useCases": "تلخيص القضايا، البحث القانوني الذكي (RAG)، الأتمتة",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.moj.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "وزارة الموارد البشرية والتنمية الاجتماعية",
  "classification": "وزارة",
  "domain": "العمل والتنمية",
  "useCases": "تحليل سوق العمل، أتمتة الدعم، الامتثال",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.hrsd.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "وزارة الطاقة",
  "classification": "وزارة",
  "domain": "الطاقة",
  "useCases": "نمذجة الطاقة، استشراف الطلب، حوكمة البيانات",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.moenergy.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "وزارة التجارة",
  "classification": "وزارة",
  "domain": "التجارة والأعمال",
  "useCases": "الرقابة الذكية، كشف التستر التجاري، خدمة المستثمرين",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://mc.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "وزارة البلديات والإسكان",
  "classification": "وزارة",
  "domain": "البلديات والإسكان",
  "useCases": "المدن الذكية، الرقابة البصرية للمخالفات، التخطيط العمراني",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://momah.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "وزارة النقل والخدمات اللوجستية",
  "classification": "وزارة",
  "domain": "النقل واللوجستيات",
  "useCases": "إدارة الحركة المرورية، سلاسل الإمداد الذكية",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://mot.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "وزارة المالية",
  "classification": "وزارة",
  "domain": "المالية",
  "useCases": "التنبؤ المالي، كفاءة الإنفاق، تحليل البيانات المالية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.mof.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "وزارة الاستثمار",
  "classification": "وزارة",
  "domain": "الاستثمار",
  "useCases": "ذكاء الأعمال للمستثمرين، أتمتة التراخيص",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://misa.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "هيئة الزكاة والضريبة والجمارك (ZATCA)",
  "classification": "هيئة",
  "domain": "المالية والجمارك",
  "useCases": "كشف التهرب الضريبي، الفوترة الذكية، التخليص الآلي",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://zatca.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "هيئة السوق المالية (CMA)",
  "classification": "هيئة",
  "domain": "الأسواق المالية",
  "useCases": "مراقبة التداولات، كشف الاحتيال المالي، تحليل الإفصاحات",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://cma.org.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "الهيئة العامة للغذاء والدواء (SFDA)",
  "classification": "هيئة",
  "domain": "الصحة والرقابة",
  "useCases": "تقييم المخاطر، أتمتة الفسح والتسجيل، الرقابة الذكية",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.sfda.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "الهيئة السعودية للمواصفات والمقاييس (SASO)",
  "classification": "هيئة",
  "domain": "المواصفات والجودة",
  "useCases": "فحص المطابقة الذكي، معالجة اللوائح الفنية",
  "priority": "متوسطة - مرتفعة (Tier 2)",
  "website": "https://www.saso.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "هيئة كفاءة الإنفاق والمشروعات الحكومية (EXPRO)",
  "classification": "هيئة",
  "domain": "المشتريات والمشاريع",
  "useCases": "تحليل العقود والمناقصات، تحسين كفاءة الإنفاق",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://expro.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "الهيئة السعودية للبيانات والذكاء الاصطناعي (SDAIA)",
  "classification": "هيئة",
  "domain": "البيانات والذكاء الاصطناعي",
  "useCases": "المنصات الوطنية، نماذج اللغة العربية، الحوكمة",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://sdaia.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "هيئة الحكومة الرقمية (DGA)",
  "classification": "هيئة",
  "domain": "التحول الرقمي",
  "useCases": "قياس النضج الرقمي، معايير التجربة الرقمية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://dga.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "الهيئة الوطنية للأمن السيبراني (NCA)",
  "classification": "هيئة",
  "domain": "الأمن السيبراني",
  "useCases": "حوكمة ضوابط أمن الذكاء الاصطناعي (AICC)، الرصد الذكي",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://nca.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "صندوق التنمية العقارية (REDF)",
  "classification": "صندوق",
  "domain": "التمويل العقاري",
  "useCases": "التقييم الائتماني الذكي، خدمة المستفيدين",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://redf.gov.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "صندوق تنمية الموارد البشرية (هدف - HRDF)",
  "classification": "صندوق",
  "domain": "التوظيف والتدريب",
  "useCases": "مواءمة الوظائف بالذكاء الاصطناعي، التوجيه المهني",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.hrdf.org.sa",
  "included": true
 },
 {
  "sector": "1. القطاع الحكومي",
  "name": "صندوق التنمية الصناعية السعودي (SIDF)",
  "classification": "صندوق",
  "domain": "التمويل الصناعي",
  "useCases": "تقييم جدوى المشاريع، تحليل المخاطر الصناعية",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.sidf.gov.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "نيوم (NEOM)",
  "classification": "مشروع كبرى (Giga-Project)",
  "domain": "المدن الذكية والتقنية",
  "useCases": "الأنظمة المعرفية، المدن الإدراكية، الأتمتة الشاملة",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.neom.com",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "شركة البحر الأحمر الدولية (RSG)",
  "classification": "مشروع كبرى (Giga-Project)",
  "domain": "السياحة المتجددة",
  "useCases": "تجربة الضيوف الذكية، الاستدامة البيئية، إدارة المرافق",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.redseaglobal.com",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "شركة الدرعية (Diriyah Company)",
  "classification": "مشروع كبرى (Giga-Project)",
  "domain": "التطوير الثقافي والعقاري",
  "useCases": "إدارة الوجهات الذكية، خدمة الزوار، تحليل البيانات",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.diriyah.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "شركة القدية للاستثمار (Qiddiya)",
  "classification": "مشروع كبرى (Giga-Project)",
  "domain": "الترفيه والرياضة",
  "useCases": "تخصيص تجربة الزوار، إدارة الحشود، الأتمتة",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://qiddiya.com",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "مجموعة روشن (ROSHN)",
  "classification": "مشروع كبرى (Giga-Project)",
  "domain": "التطوير العقاري",
  "useCases": "إدارة المشاريع الذكية، خدمة العملاء، تسعير العقارات",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.roshn.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "الهيئة الملكية لمدينة الرياض (RCRC)",
  "classification": "هيئة تطوير",
  "domain": "التطوير الحضري",
  "useCases": "التخطيط الحضري الذكي، النقل العام، المرصد الحضري",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.rcrc.gov.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "الهيئة الملكية لمحافظة العلا (RCU)",
  "classification": "هيئة تطوير",
  "domain": "السياحة والتراث",
  "useCases": "حماية التراث بالرؤية الحاسوبية، السياحة الذكية",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.rcu.gov.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "صندوق الاستثمارات العامة (PIF)",
  "classification": "صندوق سيادي",
  "domain": "الاستثمار",
  "useCases": "تحليل الصفقات، حوكمة المحفظة الاستثمارية، الأتمتة",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.pif.gov.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "الشركة السعودية للذكاء الاصطناعي (SCAI)",
  "classification": "شركة مملوكة لـ PIF",
  "domain": "الذكاء الاصطناعي",
  "useCases": "بناء حلول الذكاء الاصطناعي المتقدمة، الشراكات التقنية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://scai.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "شركة هُمام (HUMAIN)",
  "classification": "شركة مملوكة لـ PIF",
  "domain": "الذكاء الاصطناعي والبنية التحتية",
  "useCases": "تطوير النماذج اللغوية الضخمة، مراكز بيانات الذكاء الاصطناعي",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.pif.gov.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "شركة عِلم (Elm)",
  "classification": "شركة شبه حكومية مدرجة",
  "domain": "الحلول الرقمية",
  "useCases": "تطوير المنتجات الرقمية الذكية، الرؤية الحاسوبية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.elm.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "شركة ثقة لخدمات الأعمال (Thiqah)",
  "classification": "شركة شبه حكومية",
  "domain": "خدمات الأعمال الذكية",
  "useCases": "تحليل بيانات الأعمال، أتمتة الخدمات الحكومية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.thiqah.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "الشركة السعودية للتحكم التقني والأمني (تحكم)",
  "classification": "شركة شبه حكومية",
  "domain": "السلامة المرورية والتقنية",
  "useCases": "الرؤية الحاسوبية، تحليل المرور، المدن الآمنة",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://tahakom.com",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "الشركة السعودية لتقنية المعلومات (SITE)",
  "classification": "شركة مملوكة لـ PIF",
  "domain": "الأمن السيبراني والتقنية",
  "useCases": "الأمن السيبراني المدعوم بالذكاء الاصطناعي، السحابة الآمنة",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://site.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "أرامكو السعودية (Saudi Aramco)",
  "classification": "شركة وطنية مدرجة",
  "domain": "الطاقة والبتروكيماويات",
  "useCases": "الصيانة التنبؤية، تحسين الإنتاج، نماذج الطاقة",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.aramco.com",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "سابك (SABIC)",
  "classification": "شركة وطنية مدرجة",
  "domain": "البتروكيماويات",
  "useCases": "تحسين سلاسل الإمداد، التصنيع الذكي، البحث والتطوير",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.sabic.com",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "شركة التعدين العربية السعودية (معادن)",
  "classification": "شركة وطنية مدرجة",
  "domain": "التعدين",
  "useCases": "الاستكشاف الذكي، السلامة الصناعية، الصيانة التنبؤية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.maaden.com.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "الشركة السعودية للكهرباء (SEC)",
  "classification": "شركة وطنية مدرجة",
  "domain": "المرافق والطاقة",
  "useCases": "الشبكات الذكية، التنبؤ بالأحمال، خدمة المشتركين",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.se.com.sa",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "الخطوط السعودية (Saudia)",
  "classification": "مجموعة وطنية",
  "domain": "الطيران",
  "useCases": "التسعير الديناميكي، خدمة المسافرين، جدولة العمليات",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.saudia.com",
  "included": true
 },
 {
  "sector": "2. شبه الحكومي ومشاريع الرؤية",
  "name": "الشركة السعودية للصناعات العسكرية (SAMI)",
  "classification": "شركة مملوكة لـ PIF",
  "domain": "الصناعات الدفاعية",
  "useCases": "الأنظمة الذكية، التصنيع المتقدم، سلاسل الإمداد",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.sami.com.sa",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "البنك الأهلي السعودي (SNB)",
  "classification": "بنك محلي",
  "domain": "المصرفية",
  "useCases": "التقييم الائتماني، كشف الاحتيال، مساعدو خدمة العملاء",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.alahli.com",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "مصرف الراجحي (Al Rajhi Bank)",
  "classification": "بنك محلي",
  "domain": "المصرفية الإسلامية",
  "useCases": "الأتمتة الشاملة، التسويق المخصص، إدارة المخاطر",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.alrajhibank.com.sa",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "بنك الرياض (Riyad Bank)",
  "classification": "بنك محلي",
  "domain": "المصرفية",
  "useCases": "المصرفية المفتوحة، التحليل التنبؤي، امتثال ساما",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.riyadbank.com",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "البنك السعودي الأول (SAB)",
  "classification": "بنك محلي",
  "domain": "المصرفية",
  "useCases": "الخدمات المصرفية للشركات، مكافحة غسل الأموال (AML)",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.sab.com",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "مصرف الإنماء (Alinma Bank)",
  "classification": "بنك محلي",
  "domain": "المصرفية الإسلامية",
  "useCases": "الوكلاء الأذكياء للعملاء، أتمتة العمليات الداخلية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.alinma.com",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "البنك السعودي الفرنسي (BSF)",
  "classification": "بنك محلي",
  "domain": "المصرفية",
  "useCases": "إدارة الثروات الذكية، تحليل المخاطر الائتمانية",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.bsf.sa",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "البنك العربي الوطني (ANB)",
  "classification": "بنك محلي",
  "domain": "المصرفية",
  "useCases": "تحسين تجربة العملاء، أتمتة القروض، الامتثال",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.anb.com.sa",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "بنك البلاد (Bank Albilad)",
  "classification": "بنك محلي",
  "domain": "المصرفية الإسلامية",
  "useCases": "الحوالات الذكية، خدمة العملاء، تحليل البيانات",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.bankalbilad.com",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "بنك الجزيرة (Bank AlJazira)",
  "classification": "بنك محلي",
  "domain": "المصرفية الإسلامية",
  "useCases": "الخدمات الرقمية، أتمتة الإجراءات، إدارة المخاطر",
  "priority": "متوسطة - مرتفعة (Tier 2)",
  "website": "https://www.bankaljazira.com",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "البنك السعودي للاستثمار (SAIB)",
  "classification": "بنك محلي",
  "domain": "المصرفية",
  "useCases": "تحليل بيانات الشركات، خدمة العملاء الذكية",
  "priority": "متوسطة - مرتفعة (Tier 2)",
  "website": "https://www.saib.com.sa",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "بنك الخليج الدولي - السعودية (GIB)",
  "classification": "بنك محلي",
  "domain": "المصرفية",
  "useCases": "المصرفية الرقمية (ميم)، تحليل الاستثمارات",
  "priority": "متوسطة - مرتفعة (Tier 2)",
  "website": "https://www.gib.com",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "بنك إس تي سي (stc bank)",
  "classification": "بنك رقمي",
  "domain": "المصرفية الرقمية",
  "useCases": "بنك رقمي بالكامل يعتمد على AI في التقييم والخدمة",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://stcbank.com.sa",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "بنك دال 360 (D360 Bank)",
  "classification": "بنك رقمي",
  "domain": "المصرفية الرقمية",
  "useCases": "بنية سحابية حديثة، وكلاء محادثة، تقييم ائتماني فوري",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://d360.com",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "بنك فيجن (Vision Bank)",
  "classification": "بنك رقمي",
  "domain": "المصرفية الرقمية",
  "useCases": "تخصيص المنتجات المالية، أتمتة الامتثال والعمليات",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://visionbank.com.sa",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "بنك عز (Ezz Bank)",
  "classification": "بنك رقمي",
  "domain": "المصرفية الرقمية",
  "useCases": "الخدمات المصرفية الذكية للأفراد والمنشآت",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.sama.gov.sa",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "شركة التعاونية للتأمين (Tawuniya)",
  "classification": "شركة تأمين",
  "domain": "التأمين",
  "useCases": "تسوية المطالبات آلياً، كشف الاحتيال التأميني، التسعير",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.tawuniya.com",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "بوبا العربية للتأمين التعاوني (Bupa Arabia)",
  "classification": "شركة تأمين",
  "domain": "التأمين الصحي",
  "useCases": "الموافقات الطبية الذكية، تحليل البيانات الصحية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://bupa.com.sa",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "شركة الراجحي للتأمين التعاوني (تكافل الراجحي)",
  "classification": "شركة تأمين",
  "domain": "التأمين",
  "useCases": "أتمتة الاكتتاب، خدمة العملاء، كشف الاحتيال",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.alrajhitakaful.com",
  "included": true
 },
 {
  "sector": "3. القطاع البنكي والمالي",
  "name": "الشركة السعودية للمدفوعات (Saudi Payments)",
  "classification": "بنية تحتية مالية",
  "domain": "المدفوعات",
  "useCases": "رصد الاحتيال اللحظي في المدفوعات، تحليل التدفقات",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://saudipayments.com",
  "included": true
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "مجموعة stc",
  "classification": "مشغل اتصالات رئيسي",
  "domain": "الاتصالات والخدمات الرقمية",
  "useCases": "تحسين الشبكات (Self-Healing)، منتجات AI لقطاع الأعمال",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.stc.com.sa",
  "included": true
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة solutions by stc",
  "classification": "ذراع تقني وتكامل أنظمة",
  "domain": "تقنية المعلومات",
  "useCases": "تقديم حلول الذكاء الاصطناعي والسحابة للجهات الحكومية والخاصة",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://solutions.com.sa",
  "included": false
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة center3",
  "classification": "بنية تحتية رقمية",
  "domain": "مراكز البيانات",
  "useCases": "مراكز بيانات مهيأة لأحمال الذكاء الاصطناعي (AI-Ready)",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://center3.com",
  "included": false
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة اتحاد اتصالات (موبايلي - Mobily)",
  "classification": "مشغل اتصالات رئيسي",
  "domain": "الاتصالات",
  "useCases": "تحليل بيانات المشتركين، خدمة العملاء، حلول B2B",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.mobily.com.sa",
  "included": true
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة الاتصالات المتنقلة السعودية (زين - Zain KSA)",
  "classification": "مشغل اتصالات رئيسي",
  "domain": "الاتصالات",
  "useCases": "شبكات 5G الذكية، أتمتة خدمة العملاء، الحوسبة السحابية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://sa.zain.com",
  "included": true
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة اتحاد سلام للاتصالات (Salam)",
  "classification": "مشغل اتصالات",
  "domain": "الاتصالات والنطاق العريض",
  "useCases": "خدمات الربط الذكي للشركات، الأمن السيبراني",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://salam.sa",
  "included": true
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة اتحاد جو للاتصالات (GO Telecom)",
  "classification": "مشغل اتصالات",
  "domain": "الاتصالات والخدمات التقنية",
  "useCases": "التحول الرقمي للمنشآت، حلول الذكاء الاصطناعي",
  "priority": "متوسطة - مرتفعة (Tier 2)",
  "website": "https://www.go.com.sa",
  "included": true
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة أبراج الاتصالات (توال - TAWAL)",
  "classification": "شركة بنية تحتية",
  "domain": "أبراج الاتصالات",
  "useCases": "الصيانة التنبؤية للأبراج، إدارة الطاقة الذكية",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://tawal.com.sa",
  "included": true
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة المعمر لأنظمة المعلومات (MIS)",
  "classification": "شركة تقنية مدرجة",
  "domain": "تكامل الأنظمة ومراكز البيانات",
  "useCases": "مشاريع الذكاء الاصطناعي الحكومية، الحوسبة السحابية",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.mis.com.sa",
  "included": false
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة العرض المتقن للخدمات التجارية (2P)",
  "classification": "شركة تقنية مدرجة",
  "domain": "التشغيل التقني وتجربة العملاء",
  "useCases": "مراكز الاتصال الذكية (AI Contact Centers)، التحول الرقمي",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.2p.com.sa",
  "included": false
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة عزم السعودية للاتصالات وتقنية المعلومات",
  "classification": "شركة تقنية مدرجة",
  "domain": "الاستشارات والتقنية",
  "useCases": "تطوير المنصات الحكومية، تحليل البيانات والذكاء الاصطناعي",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://azm.sa",
  "included": false
 },
 {
  "sector": "4. قطاع الاتصالات والتقنية",
  "name": "شركة ديتاساد (DETASAD)",
  "classification": "مزود خدمات سحابية",
  "domain": "السحابة ومراكز البيانات",
  "useCases": "السحابة السيادية، استضافة نماذج الذكاء الاصطناعي",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.detasad.com",
  "included": false
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "مجموعة الدكتور سليمان الحبيب الطبية",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "الرعاية الصحية",
  "useCases": "التشخيص الطبي بالذكاء الاصطناعي، أتمتة المستشفيات",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://hmg.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة المواساة للخدمات الطبية",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "الرعاية الصحية",
  "useCases": "تحليل السجلات الطبية، إدارة الموارد، خدمة المرضى",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.mouwasat.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "مجموعة فقيه الطبية",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "الرعاية الصحية",
  "useCases": "الرعاية الذكية، الأتمتة الإدارية والطبية",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://fakeeh.care",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة دله للخدمات الصحية",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "الرعاية الصحية",
  "useCases": "تحسين تجربة المريض، التحليل التنبؤي للعمليات",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.dallah-hospital.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة النهدي الطبية",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "الصيدليات والتجزئة الصحية",
  "useCases": "التخصيص الفائق للعملاء، إدارة المخزون، الرعاية عن بُعد",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.nahdi.sa",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة الدواء للخدمات الطبية",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "الصيدليات والتوزيع",
  "useCases": "التنبؤ بالطلب الدوائي، أتمتة سلاسل الإمداد",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.al-dawaa.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة المراعي (Almarai)",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "الأغذية والمشروبات",
  "useCases": "التنبؤ بالطلب، سلاسل الإمداد الذكية، التصنيع المؤتمت",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.almarai.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "مجموعة صافولا (Savola Group)",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "الأغذية والتجزئة",
  "useCases": "تحليل سلوك المستهلك، تحسين الإنتاج والتوزيع",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.savola.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة جرير للتسويق (مكتبة جرير)",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "التجزئة",
  "useCases": "التسعير الذكي، إدارة المخزون، مساعدو التسوق",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.jarir.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة أسواق عبدالله العثيم",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "التجزئة الاستهلاكية",
  "useCases": "تحليل سلة المشتريات، ولاء العملاء، سلسلة الإمداد",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.othaimmarkets.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة بنده للتجزئة",
  "classification": "شركة كبرى (تابعة لصافولا)",
  "domain": "التجزئة الاستهلاكية",
  "useCases": "التنبؤ بالمبيعات، إدارة الفروع، العروض المخصصة",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.panda.com.sa",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "مجموعة سينومي (الحكير سابقاً)",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "التجزئة والمراكز التجارية",
  "useCases": "تحليل حركة الزوار، التسويق الذكي، التجارة الإلكترونية",
  "priority": "متوسطة - مرتفعة (Tier 2)",
  "website": "https://cenomi.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "الشركة الوطنية السعودية للنقل البحري (البحري)",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "النقل البحري واللوجستيات",
  "useCases": "تحسين مسارات السفن، استهلاك الوقود، الصيانة التنبؤية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.bahri.sa",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة سال السعودية للخدمات اللوجستية (SAL)",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "المناولة الأرضية واللوجستيات",
  "useCases": "أتمتة المستودعات، تتبع الشحنات، جدولة العمليات",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.sal.sa",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة طيران ناس (flynas)",
  "classification": "شركة طيران كبرى",
  "domain": "الطيران",
  "useCases": "التسعير الديناميكي، خدمة المسافرين، كفاءة التشغيل",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.flynas.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة أكوا باور (ACWA Power)",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "الطاقة المتجددة وتحلية المياه",
  "useCases": "تحسين أداء محطات الطاقة الشمسية والتحلية بالذكاء الاصطناعي",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://www.acwapower.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "شركة دار الأركان للتطوير العقاري",
  "classification": "شركة مدرجة (تاسي)",
  "domain": "التطوير العقاري",
  "useCases": "تحليل السوق العقاري، إدارة المبيعات والعملاء",
  "priority": "متوسطة - مرتفعة (Tier 2)",
  "website": "https://www.daralarkan.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "مجموعة المهيدب",
  "classification": "مجموعة عائلية كبرى (Tier-1)",
  "domain": "الاستثمار والصناعة والمقاولات",
  "useCases": "حوكمة البيانات عبر الشركات التابعة، الأتمتة المالية",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.muhaidib.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "مجموعة العليان",
  "classification": "مجموعة عائلية كبرى (Tier-1)",
  "domain": "الاستثمار والتجارة والصناعة",
  "useCases": "تحليل الأداء الاستثماري، أتمتة العمليات المشتركة",
  "priority": "مرتفعة (Tier 1)",
  "website": "https://www.olayan.com",
  "included": true
 },
 {
  "sector": "5. القطاع الخاص (الشركات الكبرى)",
  "name": "مجموعة عبداللطيف جميل",
  "classification": "مجموعة عائلية كبرى (Tier-1)",
  "domain": "السيارات والطاقة والتمويل",
  "useCases": "التمويل الذكي، تجربة العملاء، الصيانة التنبؤية",
  "priority": "مرتفعة جداً (Tier 1)",
  "website": "https://alj.com",
  "included": true
 }
];
