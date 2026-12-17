import { z } from "zod";

const name = z.string().trim().min(2, "Please enter your name.").max(120);
const email = z
  .string()
  .trim()
  .min(1, "Please enter your email address.")
  .email("Please enter a valid email address.")
  .max(200);
const message = z
  .string()
  .trim()
  .min(10, "Please write at least 10 characters.")
  .max(4000, "Message is too long (max 4000 characters).");
// Honeypot: hidden field. Real users leave it empty; the API drops any
// submission that fills it (and returns a neutral success).
const honeypot = z.string().max(500).optional();

export const contactSchema = z.object({
  type: z.literal("contact"),
  name,
  email,
  subject: z.string().trim().min(1, "Please choose a subject.").max(160),
  message,
  company: honeypot,
});

export const volunteerSchema = z.object({
  type: z.literal("volunteer"),
  name,
  email,
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30)
    .regex(/^[0-9+\-()\s]+$/, "Please enter a valid phone number."),
  interest: z.string().trim().min(1, "Please choose an area of interest."),
  message,
  company: honeypot,
});

export const partnerSchema = z.object({
  type: z.literal("partner"),
  organisation: z.string().trim().min(2, "Please enter the organisation name.").max(160),
  contactPerson: name,
  email,
  message,
  company: honeypot,
});

export const submissionSchema = z.discriminatedUnion("type", [
  contactSchema,
  volunteerSchema,
  partnerSchema,
]);

export type ContactValues = z.input<typeof contactSchema>;
export type VolunteerValues = z.input<typeof volunteerSchema>;
export type PartnerValues = z.input<typeof partnerSchema>;
export type Submission = z.output<typeof submissionSchema>;
