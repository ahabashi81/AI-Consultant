"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/ai-market-study2", label: "AI Consultation market study2" },
  { href: "/entities", label: "Entities in Saudi Arabia" },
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
