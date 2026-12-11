import { NextResponse } from "next/server";
import { fieldErrors, reservationSchema, type ReservationInput } from "@/lib/reservation";

export const runtime = "nodejs";

/**
 * Prijem zahteva za rezervaciju.
 * Povezivanje (vidi README / .env.example):
 *  - RESEND_API_KEY + RESERVATION_TO_EMAIL  → slanje emaila osoblju
 *  - RESERVATION_WEBHOOK_URL                → JSON POST ka vašem sistemu
 * Ako ništa nije podešeno, vraća 503 i sajt NE prikazuje lažnu potvrdu.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const parsed = reservationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid", fields: fieldErrors(parsed.error) }, { status: 422 });
  }
  const data = parsed.data;
  // Bot je popunio skriveno polje — tiho odbaci.
  if (data.company) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.RESERVATION_TO_EMAIL;
  const webhook = process.env.RESERVATION_WEBHOOK_URL;

  if (!(resendKey && toEmail) && !webhook) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    if (resendKey && toEmail) await sendEmail(data, resendKey, toEmail);
    if (webhook) {
      const r = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "reservation", createdAt: new Date().toISOString(), ...data, company: undefined }),
      });
      if (!r.ok) throw new Error(`Webhook ${r.status}`);
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[reservation]", e);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

async function sendEmail(d: ReservationInput, key: string, to: string) {
  const from = process.env.RESERVATION_FROM_EMAIL || "KUTAK rezervacije <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Ime i prezime", d.name],
    ["Telefon", d.phone],
    ["Datum", d.date.split("-").reverse().join(".") + "."],
    ["Vreme", d.time],
    ["Broj gostiju", String(d.guests)],
    ["Napomena", d.note || "—"],
    ["Jezik sajta", d.locale.toUpperCase()],
  ];
  const html = `<div style="font-family:Arial,sans-serif;color:#171C18">
    <h2 style="font-family:Georgia,serif;color:#10281E">Nova rezervacija — KUTAK</h2>
    <table cellpadding="8" style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="color:#6b6b6b">${k}</td><td><strong>${esc(v)}</strong></td></tr>`)
      .join("")}</table>
    <p style="color:#6b6b6b;font-size:13px">Rezervacija nije potvrđena dok gost ne bude kontaktiran.</p></div>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      subject: `Rezervacija: ${d.name}, ${d.date.split("-").reverse().join(".")} u ${d.time} (${d.guests})`,
      html,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
}
