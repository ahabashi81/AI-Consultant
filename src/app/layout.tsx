import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nabeh | AI Consulting Unit: Feasibility Study",
  description: "High-level feasibility study and business case for Nabeh's AI Consulting Unit, Saudi Arabia 2027–2030",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <aside className="sidebar">
          <Link href="/" className="brand">
            <Image src="/nabeh-logo.png" alt="Nabeh" width={118} height={42} priority />
          </Link>
          <p className="brand-sub">AI Consulting Unit<br /><span>Feasibility study · 2027–2030</span></p>
          <Nav />
          <p className="sidebar-foot">Confidential · For management review</p>
        </aside>
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
