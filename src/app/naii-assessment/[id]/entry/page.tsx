import AssessmentForm from "@/components/naii/AssessmentForm";
import { entityNames, getAssessment, loadAnswers } from "@/lib/naii/store";
import { saveAllAction } from "../../actions";

export const dynamic = "force-dynamic";

export default async function Entry({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const id = Number((await params).id);
  const saved = (await searchParams).saved === "1";
  const a = getAssessment(id)!;
  return <AssessmentForm action={saveAllAction.bind(null, id)} entity={a.entity} cycle={a.cycle} ans={loadAnswers(id)} names={entityNames()} saved={saved} />;
}
