"use client";

import { useState } from "react";
import { retailerInquirySchema } from "@/lib/validation";

type FormState = {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  location: string;
  estimatedVolume: string;
  message: string;
  consent: boolean;
  companyWebsite: string;
};

const initialState: FormState = {
  businessName: "",
  contactName: "",
  email: "",
  phone: "",
  location: "",
  estimatedVolume: "",
  message: "",
  consent: false,
  companyWebsite: "",
};

export default function RetailerInquiryForm() {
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

    const parsed = retailerInquirySchema.safeParse(form);

    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/retailer-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json();

      if (!response.ok) {
        setErrors(payload.errors ?? {});
        setStatus({
          type: "error",
          message:
            payload.message ?? "The retailer inquiry could not be submitted.",
        });
        return;
      }

      setForm(initialState);
      setStatus({
        type: "success",
        message:
          "Retail inquiry received. Your request is ready for review in the inquiry dashboard.",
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
          Retail inquiry details
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Tell us where the product would be sold and the expected volume so the
          request can be evaluated as a retail or distributor opportunity.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Business name"
          htmlFor="businessName"
          error={errors.businessName}
        >
          <input
            id="businessName"
            value={form.businessName}
            onChange={(event) =>
              updateField("businessName", event.target.value)
            }
            className="form-field"
            autoComplete="organization"
            placeholder="Harbor Home Supply"
            required
          />
        </Field>

        <Field
          label="Contact name"
          htmlFor="contactName"
          error={errors.contactName}
        >
          <input
            id="contactName"
            value={form.contactName}
            onChange={(event) => updateField("contactName", event.target.value)}
            className="form-field"
            autoComplete="name"
            placeholder="Morgan Chen"
            required
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" htmlFor="retailerEmail" error={errors.email}>
          <input
            id="retailerEmail"
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="form-field"
            autoComplete="email"
            placeholder="buyer@example.com"
            required
          />
        </Field>

        <Field
          label="Phone (optional)"
          htmlFor="retailerPhone"
          error={errors.phone}
        >
          <input
            id="retailerPhone"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            className="form-field"
            autoComplete="tel"
            placeholder="Optional"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Location (optional)"
          htmlFor="location"
          error={errors.location}
        >
          <input
            id="location"
            value={form.location}
            onChange={(event) => updateField("location", event.target.value)}
            className="form-field"
            placeholder="City, state, or region"
          />
        </Field>

        <Field
          label="Estimated volume (optional)"
          htmlFor="estimatedVolume"
          error={errors.estimatedVolume}
        >
          <input
            id="estimatedVolume"
            value={form.estimatedVolume}
            onChange={(event) =>
              updateField("estimatedVolume", event.target.value)
            }
            className="form-field"
            placeholder="Example: 100 units per quarter"
          />
        </Field>
      </div>

      <Field
        label="Message (optional)"
        htmlFor="retailerMessage"
        error={errors.message}
      >
        <textarea
          id="retailerMessage"
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="form-field min-h-32 resize-y"
        />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="retailerCompanyWebsite">Company website</label>
        <input
          id="retailerCompanyWebsite"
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
          I agree to have this retail inquiry stored and reviewed for a response
          about AquaFlow Snap.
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
        className="inline-flex h-12 items-center justify-center rounded-lg bg-slate-950 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Submit retail inquiry"}
      </button>
    </form>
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

function toFieldErrors(fieldErrors: Record<string, string[] | undefined>) {
  return Object.fromEntries(
    Object.entries(fieldErrors).map(([key, value]) => [key, value?.[0] ?? ""]),
  );
}
