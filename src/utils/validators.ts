import { z } from "zod";

export const applicationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(60, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email."),
  contactNumber: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{10,15}$/, "Contact number must be 10–15 digits."),
  whyHire: z
    .string()
    .trim()
    .min(30, "Please write at least 30 characters.")
    .max(500, "Keep it under 500 characters."),
});

export type ApplicationFormValues = z.infer<typeof applicationSchema>;