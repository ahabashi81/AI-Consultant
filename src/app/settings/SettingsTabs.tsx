"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/settings", label: "Model inputs" },
  { href: "/settings/entities", label: "Entities in Saudi Arabia" },
];

export default function SettingsTabs() {
  const path = usePathname();
  return (
    <div className="settings-tabs no-print">
      {TABS.map((t) => <Link key={t.href} href={t.href} className={path === t.href ? "on" : ""}>{t.label}</Link>)}
    </div>
  );
}
