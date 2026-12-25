import { notFound } from "next/navigation";
import type { Lang } from "@/lib/roadmap/library";
import { STEPS, type Step } from "@/lib/roadmap/model";
import { getR, loadAll } from "@/lib/roadmap/store";
import { Top } from "@/components/roadmap/ui";
import PrintButton from "@/components/roadmap/PrintButton";
import Profile from "@/components/roadmap/Profile";
import Gaps from "@/components/roadmap/Gaps";
import Initiatives from "@/components/roadmap/Initiatives";
import Priorities from "@/components/roadmap/Priorities";
import Plan from "@/components/roadmap/Plan";
import Report from "@/components/roadmap/Report";

export const dynamic = "force-dynamic";

export default async function RoadmapStep({ params, searchParams }: { params: Promise<{ id: string; step: string }>; searchParams: Promise<{ lang?: string; saved?: string }> }) {
  const p = await params, sp = await searchParams, id = Number(p.id), step = p.step as Step;
  const r = Number.isInteger(id) ? getR(id) : undefined;
  if (!r || !STEPS.includes(step)) notFound();
  const lang: Lang = sp.lang === "ar" ? "ar" : "en", saved = sp.saved === "1";
  const all = loadAll(r), props = { r, all, lang, saved };
  // Remount the form after a save so every field shows the stored value.
  const key = `${step}-${lang}-${r.updatedAt}`;
  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <Top id={id} entity={r.entity} year={r.year} step={step} lang={lang} form={step !== "report"} extra={step === "report" ? <PrintButton label={lang === "ar" ? "طباعة / PDF" : "Print / PDF"} /> : null} />
      {step === "profile" && <Profile key={key} r={r} lang={lang} saved={saved} />}
      {step === "gaps" && <Gaps key={key} {...props} />}
      {step === "initiatives" && <Initiatives key={key} {...props} />}
      {step === "priorities" && <Priorities key={key} {...props} />}
      {step === "plan" && <Plan {...props} />}
      {step === "report" && <Report {...props} />}
    </div>
  );
}
