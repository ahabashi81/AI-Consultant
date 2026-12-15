import Link from "next/link";
import AssessmentForm from "@/components/naii/AssessmentForm";
import { entityNames } from "@/lib/naii/store";
import { createWithAnswersAction } from "../actions";

export const dynamic = "force-dynamic";

export default function NewAssessment() {
  return (
    <div dir="rtl">
      <div className="nf-top"><div className="n-crumb"><Link href="/naii-assessment">المؤشر الوطني للذكاء الاصطناعي</Link> › تقييم جديد</div><h1>إدخال التقييم</h1></div>
      <AssessmentForm action={createWithAnswersAction} ans={new Map()} names={entityNames()} submitLabel="حفظ وعرض النتائج" />
    </div>
  );
}
