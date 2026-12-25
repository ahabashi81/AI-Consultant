import type { Lang } from "@/lib/roadmap/library";
import { Top } from "@/components/roadmap/ui";
import Profile from "@/components/roadmap/Profile";

export const dynamic = "force-dynamic";

export default async function NewRoadmap({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang: Lang = (await searchParams).lang === "ar" ? "ar" : "en";
  return <div dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}><Top id={null} entity={lang === "ar" ? "خارطة جديدة" : "New roadmap"} year={null} step="profile" lang={lang} form={false} /><Profile r={null} lang={lang} saved={false} /></div>;
}
