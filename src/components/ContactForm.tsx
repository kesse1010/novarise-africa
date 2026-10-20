"use client";

import { useState, useTransition } from "react";
import { submitContactMessage } from "@/lib/data/contact";
import { CONTACT_REASONS } from "@/lib/contact-reasons";

type Errors = Partial<Record<"full_name" | "email" | "phone" | "reason" | "message", string>>;

const inputClass = "w-full rounded-sm border border-charcoal/20 bg-white px-4 py-3 text-sm outline-none focus:border-gold-deep";
const labelClass = "mb-1.5 block text-sm font-medium";
const errorClass = "mt-1 text-xs text-red-700";

export default function ContactForm({ defaultReason }: { defaultReason: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [sent, setSent] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const values = {
      full_name: String(data.get("full_name") || ""),
      organisation: String(data.get("organisation") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      reason: String(data.get("reason") || ""),
      message: String(data.get("message") || ""),
      website: String(data.get("website") || ""),
    };

    const found: Errors = {};
    if (!values.full_name.trim()) found.full_name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) found.email = "Please enter a valid email address.";
    if (values.phone.trim() && !/^[0-9+()\-\s]{7,30}$/.test(values.phone.trim())) found.phone = "Please enter a valid phone number.";
    if (!values.reason) found.reason = "Please choose a reason.";
    if (!values.message.trim()) found.message = "Please enter your message.";
    if (values.message.length > 2000) found.message = "Message is too long (2000 characters maximum).";

    setErrors(found);
    setServerError("");
    if (Object.keys(found).length > 0) return;

    startTransition(async () => {
      const result = await submitContactMessage(values);
      if (result.success) {
        setSent(true);
      } else {
        setServerError(result.message ?? "Something went wrong. Please try again.");
      }
    });
  };

  if (sent) {
    return (
      <div className="py-10 text-center">
        <div className="mx-auto mb-5 h-0.5 w-10 bg-gold-deep" />
        <h3 className="font-display text-3xl font-medium">Thank you.</h3>
        <p className="mt-3 text-slate">Your message has been received by NovaRise Africa.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm font-semibold underline">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className={labelClass}>Full Name *</label>
        <input name="full_name" className={inputClass} />
        {errors.full_name && <p className={errorClass}>{errors.full_name}</p>}
      </div>
      <div>
        <label className={labelClass}>Organisation</label>
        <input name="organisation" className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Email *</label>
        <input name="email" type="email" className={inputClass} />
        {errors.email && <p className={errorClass}>{errors.email}</p>}
      </div>
      <div>
        <label className={labelClass}>Phone</label>
        <input name="phone" type="tel" className={inputClass} />
        {errors.phone && <p className={errorClass}>{errors.phone}</p>}
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass}>Reason for Contact *</label>
        <select name="reason" defaultValue={defaultReason} className={inputClass}>
          <option value="" disabled>Select a reason</option>
          {CONTACT_REASONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        {errors.reason && <p className={errorClass}>{errors.reason}</p>}
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass}>Message *</label>
        <textarea name="message" rows={6} className={inputClass} />
        {errors.message && <p className={errorClass}>{errors.message}</p>}
      </div>

      {serverError && <p className="text-sm text-red-700 sm:col-span-2">{serverError}</p>}

      <div className="sm:col-span-2">
        <button type="submit" disabled={isPending} className="rounded-sm bg-charcoal px-7 py-3.5 text-sm font-semibold text-ivory disabled:opacity-60">
          {isPending ? "Sending..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}