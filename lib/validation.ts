import { z } from "zod";
import { customerTypes, inquiryTypes } from "@/lib/constants";

const normalizeText = (value: string) =>
  value
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[<>]/g, "");

const textField = (label: string, min = 2, max = 120) =>
  z
    .string()
    .transform(normalizeText)
    .pipe(
      z
        .string()
        .min(min, `${label} is required.`)
        .max(max, `${label} must be ${max} characters or fewer.`),
    );

const optionalTextField = (max = 120) =>
  z
    .string()
    .optional()
    .transform((value) => (value ? normalizeText(value) : ""))
    .pipe(z.string().max(max, `Must be ${max} characters or fewer.`));

const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .email("Enter a valid email address.")
  .max(160, "Email must be 160 characters or fewer.");

const honeypot = z
  .string()
  .optional()
  .transform((value) => value?.trim() ?? "")
  .refine((value) => value.length === 0, "Spam check failed.");

const consent = z.literal(true, {
  error: "Consent is required before submitting.",
});

export const productInquirySchema = z.object({
  fullName: textField("Full name"),
  email: emailField,
  phone: optionalTextField(40),
  inquiryType: z.enum(inquiryTypes, {
    error: "Choose an inquiry type.",
  }),
  customerType: z.enum(customerTypes, {
    error: "Choose a customer type.",
  }),
  message: textField("Message", 10, 1200),
  consent,
  companyWebsite: honeypot,
});

export const retailerInquirySchema = z.object({
  businessName: textField("Business name"),
  contactName: textField("Contact name"),
  email: emailField,
  phone: optionalTextField(40),
  location: optionalTextField(140),
  estimatedVolume: optionalTextField(80),
  message: optionalTextField(1200),
  consent,
  companyWebsite: honeypot,
});

export const newsletterSchema = z.object({
  email: emailField,
  companyWebsite: honeypot,
});

export const adminLoginSchema = z.object({
  password: z.string().min(1, "Password is required."),
});

export type ProductInquiryInput = z.infer<typeof productInquirySchema>;
export type RetailerInquiryInput = z.infer<typeof retailerInquirySchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
