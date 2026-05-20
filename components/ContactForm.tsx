"use client";

import { useState } from "react";
import { customerTypes, inquiryTypes } from "@/lib/constants";
import { productInquirySchema } from "@/lib/validation";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: string;
  customerType: string;
  message: string;
  consent: boolean;
  companyWebsite: string;
};

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  inquiryType: "Product information",
  customerType: "Homeowner",
  message: "",
  consent: false,
  companyWebsite: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (
    field: keyof FormState,
    value: string | boolean,
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);

    const parsed = productInquirySchema.safeParse(form);

    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json();

      if (!response.ok) {
        setErrors(payload.errors ?? {});
        setStatus({
          type: "error",
          message: payload.message ?? "The inquiry could not be submitted.",
        });
        return;
      }

      setForm(initialState);
      setStatus({
        type: "success",
        message:
          "Inquiry received. Your request is ready for review in the product inquiry dashboard.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-slate-950/5"
      noValidate
    >
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          Product inquiry
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Share the use case and the team can route your request to product,
          retail, or compatibility support.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName" error={errors.fullName}>
          <input
            id="fullName"
            name="fullName"
            value={form.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            autoComplete="name"
            className="form-field"
            placeholder="Jane Lee"
            required
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            autoComplete="email"
            className="form-field"
            placeholder="jane@example.com"
            required
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone (optional)" htmlFor="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            autoComplete="tel"
            className="form-field"
            placeholder="Optional"
          />
        </Field>

        <Field label="Inquiry type" htmlFor="inquiryType" error={errors.inquiryType}>
          <select
            id="inquiryType"
            name="inquiryType"
            value={form.inquiryType}
            onChange={(event) => updateField("inquiryType", event.target.value)}
            className="form-field"
            required
          >
            {inquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Customer type" htmlFor="customerType" error={errors.customerType}>
        <select
          id="customerType"
          name="customerType"
          value={form.customerType}
          onChange={(event) => updateField("customerType", event.target.value)}
          className="form-field"
          required
        >
          {customerTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message" htmlFor="message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="form-field min-h-36 resize-y"
          placeholder="Tell us what you want to know about fit, installation, retail availability, or product details."
          required
        />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsite}
          onChange={(event) =>
            updateField("companyWebsite", event.target.value)
          }
        />
      </div>

      <label className="flex gap-3 text-sm leading-6 text-slate-600">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(event) => updateField("consent", event.target.checked)}
          className="mt-1 size-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-600"
          required
        />
        <span>
          I agree to have this inquiry stored and reviewed for a response about
          AquaFlow Snap.
        </span>
      </label>
      {errors.consent ? (
        <p className="text-sm text-red-600">{errors.consent}</p>
      ) : null}

      {status ? (
        <p
          className={`rounded-lg px-4 py-3 text-sm ${
            status.type === "success"
              ? "bg-emerald-50 text-emerald-800"
              : "bg-red-50 text-red-700"
          }`}
          role="status"
        >
          {status.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-12 items-center justify-center rounded-lg bg-cyan-600 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send inquiry"}
      </button>
    </form>
  );
}

function toFieldErrors(fieldErrors: Record<string, string[] | undefined>) {
  return Object.fromEntries(
    Object.entries(fieldErrors).map(([key, value]) => [key, value?.[0] ?? ""]),
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-sm font-semibold text-slate-900"
      >
        {label}
      </label>
      {children}
      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
