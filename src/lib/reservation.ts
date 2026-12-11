import { z } from "zod";

/** Današnji datum u Novom Sadu (YYYY-MM-DD). */
export function todayInBelgrade() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Belgrade" }).format(new Date());
}

export const reservationSchema = z.object({
  name: z.string().trim().min(3, "name").max(80, "name"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s\-/()]{6,20}$/, "phone")
    .refine((v) => v.replace(/\D/g, "").length >= 6, "phone"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "date")
    .refine((v) => v >= todayInBelgrade(), "date"),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "time"),
  guests: z.coerce.number({ message: "guests" }).int("guests").min(1, "guests").max(30, "guests"),
  note: z.string().trim().max(500, "note").optional().default(""),
  locale: z.enum(["sr", "en"]).default("sr"),
  /** Honeypot polje — mora ostati prazno (zaštita od botova). */
  company: z.string().max(0).optional().default(""),
});

export type ReservationInput = z.infer<typeof reservationSchema>;
export type ReservationField = "name" | "phone" | "date" | "time" | "guests" | "note";

export function fieldErrors(error: z.ZodError) {
  const out: Partial<Record<ReservationField, true>> = {};
  for (const issue of error.issues) {
    const f = issue.path[0] as ReservationField;
    if (f) out[f] = true;
  }
  return out;
}
