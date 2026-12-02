"use client";

import { useLeadForm } from "../hooks/useLeadForm";

const inputClass =
  "w-full rounded-md border border-brand-forest/30 bg-white px-3 py-2.5 text-base text-black focus:border-brand-forest focus:outline-none focus:ring-2 focus:ring-brand-lime/60";
const labelClass = "flex flex-col gap-1.5 text-sm font-semibold text-brand-ink";

export function LeadForm() {
  const { status, error, handleSubmit, reset } = useLeadForm();

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg bg-white p-8 text-center shadow-sm">
        <p className="text-xl font-bold text-black">Request received.</p>
        <p className="mt-2 font-medium">
          We&rsquo;ll call you soon to schedule your free inspection.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 text-sm font-semibold underline underline-offset-4"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-lg bg-white p-6 shadow-sm md:grid-cols-2 md:p-8"
    >
      {/* Honeypot antispam de Web3Forms */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <label className={labelClass}>
        Full name
        <input type="text" name="name" required autoComplete="name" className={inputClass} />
      </label>

      <label className={labelClass}>
        Phone
        <input type="tel" name="phone" required autoComplete="tel" className={inputClass} />
      </label>

      <label className={labelClass}>
        Email
        <input type="email" name="email" required autoComplete="email" className={inputClass} />
      </label>

      <label className={labelClass}>
        ZIP code
        <input
          type="text"
          name="zip"
          inputMode="numeric"
          pattern="[0-9]{5}"
          maxLength={5}
          autoComplete="postal-code"
          className={inputClass}
        />
      </label>

      <label className={`${labelClass} md:col-span-2`}>
        What do you need?
        <select name="service" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Choose a service
          </option>
          <option value="Windows">Windows</option>
          <option value="Siding">Siding</option>
          <option value="Windows and siding">Windows and siding</option>
        </select>
      </label>

      <label className={`${labelClass} md:col-span-2`}>
        Anything else we should know? (optional)
        <textarea name="message" rows={3} className={inputClass} />
      </label>

      {status === "error" && error && (
        <p role="alert" className="text-sm font-medium text-red-700 md:col-span-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-md bg-brand-lime px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-lime-dark disabled:opacity-60 md:col-span-2"
      >
        {status === "submitting" ? "Sending…" : "Request my free inspection"}
      </button>
    </form>
  );
}
