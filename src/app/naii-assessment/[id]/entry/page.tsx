import AssessmentForm from "@/components/naii/AssessmentForm";
import { entityNames, getAssessment, loadAnswers } from "@/lib/naii/store";
import { saveAllAction } from "../../actions";

export const dynamic = "force-dynamic";

export default async function Entry({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const a = getAssessment(id)!;
  return <AssessmentForm action={saveAllAction.bind(null, id)} entity={a.entity} cycle={a.cycle} ans={loadAnswers(id)} names={entityNames()} submitLabel="حفظ وعرض النتائج" />;
}
