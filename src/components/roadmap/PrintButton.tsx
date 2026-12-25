"use client";
export default function PrintButton({ label }: { label: string }) {
  return <button type="button" className="mq-btn sm" onClick={() => window.print()}>{label}</button>;
}
