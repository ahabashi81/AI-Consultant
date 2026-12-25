"use client";
import { useTransition } from "react";
import { removeRoadmap } from "@/app/ai-roadmap/actions";

export default function DeleteButton({ id, label, ask }: { id: number; label: string; ask: string }) {
  const [busy, start] = useTransition();
  return <button type="button" className="del" disabled={busy} onClick={() => { if (window.confirm(ask)) start(() => removeRoadmap(id)); }}>{label}</button>;
}
