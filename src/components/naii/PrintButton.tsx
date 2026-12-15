"use client";
export default function PrintButton() {
  return <button type="button" className="n-btn" onClick={() => window.print()}>طباعة / PDF</button>;
}
