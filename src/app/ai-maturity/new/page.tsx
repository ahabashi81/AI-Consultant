import Link from "next/link";
import { UI, type Lang } from "@/lib/maturity/model";
import { entityNames } from "@/lib/naii/store";
import { createMAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewM({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang: Lang = (await searchParams).lang === "ar" ? "ar" : "en";
  const t = UI[lang], en = lang === "en";
  return (
    <div dir={en ? "ltr" : "rtl"}>
      <div className="mq-crumb"><Link href={!en ? "/ai-maturity?lang=ar" : "/ai-maturity"}>{t.title}</Link> › {t.newTitle}</div>
      <div className="mq-card">
        <h2>{t.newTitle}</h2>
        <form action={createMAction} className="mq-form" style={{ marginTop: 14 }}>
          <input type="hidden" name="lang" value={lang} />
          <label><span>{t.entity}</span><input name="entity" list="mq-entities" required placeholder={t.entityPh} /></label>
          <datalist id="mq-entities">{entityNames().map((n) => <option key={n} value={n} />)}</datalist>
          <label><span>{t.cycle}</span><input name="cycle" placeholder="2027" /></label>
          <button className="mq-btn">{t.create}</button>
        </form>
      </div>
    </div>
  );
}
