import Link from "next/link";
import { notFound } from "next/navigation";
import NaiiTabs from "@/components/naii/NaiiTabs";
import { getAssessment, STATUS } from "@/lib/naii/store";
import { isAuthed } from "@/lib/auth";
import { deleteAssessmentAction, setStatusAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function AssessmentLayout({ children, params }: { children: React.ReactNode; params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const a = Number.isInteger(id) ? getAssessment(id) : undefined;
  if (!a) notFound();
  const admin = await isAuthed();
  return (
    <>
      <div className="n-card n-head">
        <div style={{ flex: 1 }}>
          <div className="n-crumb"><Link href="/naii-assessment">تقييمات المؤشر</Link> › {a.entity}</div>
          <b style={{ color: "var(--navy)", fontSize: 16 }}>{a.entity} · {a.title}</b> {a.cycle && <span className="n-tag">{a.cycle}</span>} <span className="n-chip o">{STATUS[a.status] ?? a.status}</span>
        </div>
        <form action={setStatusAction.bind(null, a.id)} className="n-btns noprint">
          <select name="status" defaultValue={a.status} style={{ width: 150 }}>
            {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button className="n-btn sm">تحديث الحالة</button>
        </form>
        {admin && <form action={deleteAssessmentAction.bind(null, a.id)} className="noprint"><button className="n-btn sm d">حذف</button></form>}
      </div>
      <NaiiTabs id={a.id} />
      {children}
    </>
  );
}
