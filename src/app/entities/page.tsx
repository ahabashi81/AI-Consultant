import { loadEntities } from "@/lib/data";
import { num } from "@/lib/format";
import EntityDirectory from "@/components/EntityDirectory";
import { HBar } from "@/components/charts";
import { Card } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function Entities() {
  const entities = await loadEntities();
  const sectors = [...new Set(entities.map((e) => e.sector))];
  const tier1 = entities.filter((e) => /Tier 1/i.test(e.priority)).length;
  const veryHigh = entities.filter((e) => e.priority.includes("مرتفعة جداً")).length;

  return (
    <div dir="rtl" lang="ar" className="rtl">
      <header className="page-header">
        <div>
          <p className="eyebrow">Saudi entities directory</p>
          <h1>الجهات في السعودية</h1>
          <p className="lead">دليل الجهات المستهدفة لخدمات استشارات الذكاء الاصطناعي في السوق السعودي (2026)، مع التصنيف المؤسسي والمجال وأبرز حالات الاستخدام المقترحة وأولوية الاستهداف.</p>
        </div>
      </header>

      <div className="grid g4">
        <div className="stat"><span className="stat-label">إجمالي الجهات</span><span className="stat-value">{num(entities.length)}</span><span className="stat-sub">في {sectors.length} قطاعات</span></div>
        <div className="stat"><span className="stat-label">أولوية Tier 1</span><span className="stat-value">{num(tier1)}</span><span className="stat-sub">منها {num(veryHigh)} بأولوية مرتفعة جداً</span></div>
        <div className="stat"><span className="stat-label">أولوية Tier 2</span><span className="stat-value">{num(entities.length - tier1)}</span><span className="stat-sub">متوسطة إلى مرتفعة</span></div>
        <div className="stat"><span className="stat-label">أكبر قطاع</span><span className="stat-value" style={{ fontSize: 20 }}>{sectors.map((s) => [s, entities.filter((e) => e.sector === s).length] as const).sort((a, b) => b[1] - a[1])[0]?.[0]?.replace(/^\d+\.\s*/, "")}</span></div>
      </div>

      <div className="grid g2">
        <Card title="عدد الجهات حسب القطاع">
          <div dir="ltr"><HBar data={sectors.map((s) => ({ label: s.replace(/^\d+\.\s*/, ""), value: entities.filter((e) => e.sector === s).length }))} format="num" /></div>
        </Card>
        <Card title="حسب أولوية الاستهداف">
          <div dir="ltr"><HBar data={[...new Set(entities.map((e) => e.priority))].map((p) => ({ label: p, value: entities.filter((e) => e.priority === p).length }))} format="num" color="#3A93D9" /></div>
        </Card>
      </div>

      <EntityDirectory entities={entities} sectors={sectors} />
    </div>
  );
}
