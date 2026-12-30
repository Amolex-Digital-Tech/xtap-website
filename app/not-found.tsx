import Link from "next/link";

export default function NotFound() {
  return (
    <main className="pf pf-off">
      <div className="pf-off-box">
        <p style={{ fontSize: 24, fontWeight: 800, color: "var(--ink)" }}>Page not found</p>
        <p>This page doesn&apos;t exist. If you tapped a card, please contact the person who gave it to you.</p>
        <Link className="pf-save" href="/">Go to X TAP</Link>
      </div>
    </main>
  );
}
