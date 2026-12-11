"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2, Phone, Send } from "lucide-react";
import { fieldErrors, reservationSchema, todayInBelgrade, type ReservationField } from "@/lib/reservation";
import type { Dict, Locale } from "@/i18n/config";

type Status = "idle" | "sending" | "success" | "notConfigured" | "error" | "invalid";

export function ReservationForm({ locale, t, tel }: { locale: Locale; t: Dict["reservation"]; tel: string | null }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<ReservationField, true>>>({});
  const today = todayInBelgrade();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());
    const parsed = reservationSchema.safeParse({ ...raw, locale });
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      setStatus("invalid");
      const first = Object.keys(errs)[0];
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: typeof errors };
      if (res.ok && json.ok) {
        setStatus("success");
        form.reset();
      } else if (json.error === "not_configured" || res.status === 404 || res.status === 405) {
        setStatus("notConfigured");
      } else if (json.error === "invalid" && json.fields) {
        setErrors(json.fields);
        setStatus("invalid");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const label = "mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-warm-white/70";
  const err = (f: ReservationField) =>
    errors[f] ? (
      <p id={`${f}-err`} className="mt-1.5 text-[0.8rem] text-[#f0b8a4]">
        {t.errors[f]}
      </p>
    ) : null;
  const a11y = (f: ReservationField) => ({
    "aria-invalid": errors[f] ? (true as const) : undefined,
    "aria-describedby": errors[f] ? `${f}-err` : undefined,
  });

  const statusMsg =
    status === "success" ? t.status.success
    : status === "notConfigured" ? t.status.notConfigured
    : status === "error" ? t.status.error
    : status === "invalid" ? t.status.invalid
    : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid grid-cols-2 gap-x-4 gap-y-5">
      <div className="col-span-2">
        <label htmlFor="name" className={label}>{t.fields.name} *</label>
        <input id="name" name="name" autoComplete="name" required maxLength={80} className="field" {...a11y("name")} />
        {err("name")}
      </div>
      <div className="col-span-2">
        <label htmlFor="phone" className={label}>{t.fields.phone} *</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+381 6x xxx xxxx" className="field" {...a11y("phone")} />
        {err("phone")}
      </div>
      <div className="col-span-2 sm:col-span-1">
        <label htmlFor="date" className={label}>{t.fields.date} *</label>
        <input id="date" name="date" type="date" min={today} defaultValue={today} required className="field [color-scheme:dark]" {...a11y("date")} />
        {err("date")}
      </div>
      <div className="col-span-1">
        <label htmlFor="time" className={label}>{t.fields.time} *</label>
        <input id="time" name="time" type="time" step={900} required className="field [color-scheme:dark]" {...a11y("time")} />
        {err("time")}
      </div>
      <div className="col-span-1">
        <label htmlFor="guests" className={label}>{t.fields.guests} *</label>
        <input id="guests" name="guests" type="number" inputMode="numeric" min={1} max={30} defaultValue={2} required className="field" {...a11y("guests")} />
        {err("guests")}
      </div>
      <div className="col-span-2">
        <label htmlFor="note" className={label}>{t.fields.note}</label>
        <textarea id="note" name="note" rows={3} maxLength={500} placeholder={t.fields.notePlaceholder} className="field resize-none" {...a11y("note")} />
        {err("note")}
      </div>
      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="col-span-2 mt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="btn-gold w-full disabled:opacity-70 sm:w-auto">
          {status === "sending" ? <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> : <Send aria-hidden className="h-4 w-4" strokeWidth={1.5} />}
          {status === "sending" ? t.sending : t.submit}
        </button>
        <span className="text-xs text-warm-white/50">* {t.required}</span>
      </div>

      <div className="col-span-2" aria-live="polite" role="status">
        <AnimatePresence mode="wait">
          {statusMsg && (
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex gap-3 border p-4 text-sm leading-relaxed ${
                status === "success" ? "border-gold/50 bg-gold/10 text-warm-white" : "border-[#e0a08a]/50 bg-[#e0a08a]/10 text-warm-white"
              }`}
            >
              {status === "success" ? (
                <CheckCircle2 aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
              ) : (
                <AlertCircle aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-[#f0b8a4]" strokeWidth={1.5} />
              )}
              <div>
                <p>{statusMsg}</p>
                {(status === "notConfigured" || status === "error") && tel && (
                  <a href={tel} className="mt-3 inline-flex items-center gap-2 font-semibold text-gold underline-offset-4 hover:underline">
                    <Phone aria-hidden className="h-4 w-4" strokeWidth={1.5} /> {t.call}
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
