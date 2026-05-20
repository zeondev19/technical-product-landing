"use client";

import { useState } from "react";
import { newsletterSchema } from "@/lib/validation";

type NewsletterFormProps = {
  variant?: "light" | "dark";
};

export default function NewsletterForm({ variant = "light" }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isDark = variant === "dark";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setMessage(null);

    const parsed = newsletterSchema.safeParse({ email, companyWebsite });

    if (!parsed.success) {
      setError(parsed.error.flatten().fieldErrors.email?.[0] ?? "Check email.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, companyWebsite }),
      });
      const payload = await response.json();

      if (!response.ok) {
        setError(payload.message ?? "Signup failed.");
        return;
      }

      setEmail("");
      setMessage("Signed up for product updates.");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-3" noValidate>
      <label className="sr-only" htmlFor={`newsletter-${variant}`}>
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={`newsletter-${variant}`}
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className={`h-11 min-w-0 flex-1 rounded-lg border px-4 text-sm outline-none transition focus:ring-2 focus:ring-cyan-500 ${
            isDark
              ? "border-white/15 bg-white/10 text-white placeholder:text-slate-500"
              : "border-slate-200 bg-white text-slate-950 placeholder:text-slate-400"
          }`}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className={`inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 disabled:cursor-not-allowed disabled:opacity-60 ${
            isDark
              ? "bg-cyan-400 text-slate-950 hover:bg-cyan-300"
              : "bg-slate-950 text-white hover:bg-cyan-700"
          }`}
        >
          {isSubmitting ? "Sending..." : "Notify me"}
        </button>
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`newsletter-company-${variant}`}>Company website</label>
        <input
          id={`newsletter-company-${variant}`}
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(event) => setCompanyWebsite(event.target.value)}
        />
      </div>
      {error ? <p className="text-sm text-red-500">{error}</p> : null}
      {message ? (
        <p className={isDark ? "text-sm text-cyan-200" : "text-sm text-emerald-700"}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
