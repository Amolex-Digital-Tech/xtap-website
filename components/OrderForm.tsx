"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";

/** X TAP order form. Sends to /api/order (email and/or Telegram). */
export function OrderForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (String(data.phone ?? "").trim().length < 5) {
      setError("Please enter your phone number or Telegram username.");
      return;
    }
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, source: "X TAP order form" }) });
      setState(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="card form-card stack" style={{ padding: "clamp(24px, 4vw, 40px)", gap: 14, alignItems: "flex-start" }} role="status">
        <span className="tile tile-green" style={{ width: 52, height: 52 }}><Icon name="check" size={26} /></span>
        <p style={{ fontSize: 24, fontWeight: 800, color: "var(--ink)" }}>Thank you. We&apos;ll call you soon.</p>
        <p>We&apos;ll confirm your design and total price on the call.</p>
      </div>
    );
  }

  return (
    <form className="card form-card stack rv" style={{ padding: "clamp(24px, 4vw, 40px)", gap: 18 }} aria-label="Order X TAP cards" onSubmit={submit} noValidate>
      <label className="field" htmlFor="o-name">Name<input id="o-name" name="name" className="input" autoComplete="name" /></label>
      <label className="field" htmlFor="o-company">Company<input id="o-company" name="company" className="input" autoComplete="organization" /></label>
      <label className="field" htmlFor="o-phone">Phone or Telegram<input id="o-phone" name="phone" className="input" autoComplete="tel" inputMode="tel" required aria-invalid={!!error} aria-describedby={error ? "o-err" : undefined} /></label>
      <label className="field" htmlFor="o-cards">Number of cards<input id="o-cards" name="cards" className="input" type="number" min={1} inputMode="numeric" /></label>
      <label className="field" htmlFor="o-message">Message (optional)<textarea id="o-message" name="message" className="input" rows={3} style={{ resize: "vertical", minHeight: 96, paddingTop: 12 }} /></label>
      {error && <p id="o-err" role="alert" style={{ color: "#b42318", fontWeight: 600 }}>{error}</p>}
      {state === "error" && (
        <p role="alert" style={{ color: "#b42318", fontWeight: 600 }}>
          Something went wrong. Please call us on <a href={`tel:${site.phoneMain}`} style={{ color: "inherit" }}>{site.phones[0]}</a> or message us on <a href={site.whatsappOrder} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>WhatsApp</a>.
        </p>
      )}
      <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: 6 }} disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Order now"} <Icon name="arrow" size={18} />
      </button>
    </form>
  );
}
