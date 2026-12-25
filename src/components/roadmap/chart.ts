import type { Lang } from "@/lib/roadmap/library";
import { laneOf, money, type Item, type Source } from "@/lib/roadmap/model";
import type { Bar } from "./Gantt";
import { LANE_COLOR, LANE_NAME } from "./ui";

export const toBars = (plan: Item[], source: Source, lang: Lang): Bar[] => plan.map((x) => ({
  key: x.key, name: x.name[lang], quarter: x.quarter, duration: x.duration, lane: laneOf(x, source), late: x.late.length > 0,
  sub: [x.owner[lang], x.cost !== null ? `${money(x.cost, lang)} ${lang === "ar" ? "ريال" : "SAR"}` : ""].filter(Boolean).join(" · "),
}));
export const lanes = (lang: Lang) => ({ laneColor: LANE_COLOR, laneName: { base: LANE_NAME.base[lang], tech: LANE_NAME.tech[lang], use: LANE_NAME.use[lang] } });
