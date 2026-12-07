"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Nabeh AI Consulting" },
  { href: "/summary", label: "Executive summary" },
  { href: "/market", label: "Market opportunity" },
  { href: "/market1", label: "Market opportunity1" },
  { href: "/services", label: "Services & pricing" },
  { href: "/go-to-market", label: "Go-to-market & competition" },
  { href: "/team", label: "Team & hiring plan" },
  { href: "/financials", label: "Financials & scenarios" },
  { href: "/risks", label: "Risks, KPIs & gates" },
  { href: "/recommendation", label: "Recommendation" },
  { href: "/sources", label: "Assumptions & sources" },
  { href: "/entities", label: "Entities in Saudi Arabia" },
  { href: "/ai-market-study", label: "AI Consultation market study" },
  { href: "/ai-market-study2", label: "AI Consultation market study2" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="nav">
      {items.map((i, n) => (
        <Link key={i.href} href={i.href} className={path === i.href ? "active" : ""}>
          <span className="nav-num">{String(n + 1).padStart(2, "0")}</span>
          {i.label}
        </Link>
      ))}
      <div className="nav-sep" />
      <Link href="/settings" className={path.startsWith("/settings") ? "active" : ""}>
        <span className="nav-num">⚙</span>Settings
      </Link>
    </nav>
  );
}
