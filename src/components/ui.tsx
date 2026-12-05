import Link from "next/link";
import type { Scenario } from "@/lib/model";

export function PageHeader({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="page-header">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {children && <div className="page-header-aside">{children}</div>}
    </header>
  );
}

export function Stat({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: "good" | "bad" }) {
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <span className={`stat-value ${tone ?? ""}`}>{value}</span>
      {sub && <span className="stat-sub">{sub}</span>}
    </div>
  );
}

export function Card({ title, subtitle, children, className = "" }: { title?: string; subtitle?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      {title && <h2 className="card-title">{title}</h2>}
      {subtitle && <p className="card-sub">{subtitle}</p>}
      {children}
    </section>
  );
}

export function ScenarioTabs({ scenarios, active, path }: { scenarios: Scenario[]; active: string; path: string }) {
  return (
    <nav className="tabs" aria-label="Scenario">
      <span className="tabs-label">Scenario</span>
      {scenarios.map((s) => (
        <Link key={s.key} href={`${path}?s=${s.key}`} className={`tab ${s.key === active ? "active" : ""}`} scroll={false}>
          {s.name}
        </Link>
      ))}
    </nav>
  );
}

export function Tag({ kind, children }: { kind: "study" | "planning" | "external" | "good" | "bad" | "neutral"; children: React.ReactNode }) {
  return <span className={`tag tag-${kind}`}>{children}</span>;
}

export function Note({ children }: { children: React.ReactNode }) {
  return <p className="note">{children}</p>;
}
