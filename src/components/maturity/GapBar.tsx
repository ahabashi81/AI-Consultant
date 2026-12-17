import { f1 } from "@/lib/maturity/model";

const pct = (v: number) => `${(v / 5) * 100}%`;
export default function GapBar({ current, target }: { current: number | null; target: number | null }) {
  const gap = current !== null && target !== null ? target - current : null;
  return (
    <>
      <div className="mq-track">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} />)}
        {current !== null && <div className="mq-cur" style={{ width: pct(Math.max(current, 0.25)) }}><b>{f1(current)}</b></div>}
        {target !== null && <div className="mq-tgt" style={{ insetInlineStart: pct(target) }}><em>{f1(target)}</em></div>}
      </div>
      <div className={"mq-gap" + (gap !== null && gap >= 1.5 ? " big" : "")}>{gap === null ? "—" : (gap > 0 ? "+" : "") + f1(gap)}</div>
    </>
  );
}
