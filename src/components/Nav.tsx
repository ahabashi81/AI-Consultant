"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/ai-market-study2", label: "AI Consultation Market Study" },
  { href: "/naii-assessment", label: "NAII assessment" },
  { href: "/ai-maturity", label: "Nabeh AI Maturity Assessment" },
  { href: "/ai-roadmap", label: "AI Roadmap Builder" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="nav">
      {items.map((i, n) => (
        <Link key={i.href} href={i.href} className={path === i.href || path.startsWith(`${i.href}/`) ? "active" : ""}>
          <span className="nav-num">{String(n + 1).padStart(2, "0")}</span>
          {i.label}
        </Link>
      ))}
      <div className="nav-sep" />
      <div className="nav-group"><span className="nav-num">⚙</span>Settings</div>
      <Link href="/settings" className={"nav-sub" + (path === "/settings" ? " active" : "")}>Model inputs</Link>
      <Link href="/settings/entities" className={"nav-sub" + (path === "/settings/entities" ? " active" : "")}>Entities in Saudi Arabia</Link>
    </nav>
  );
}
