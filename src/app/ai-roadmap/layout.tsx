import "../ai-maturity/mx.css";
import "./rm.css";

export default function RoadmapLayout({ children }: { children: React.ReactNode }) {
  return <div className="mq rm">{children}</div>;
}
