import { z } from "zod";

export const topics = [
  "Full-time role",
  "Technical lead or project manager role",
  "ERP or business system",
  "SaaS product",
  "Something else",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Please use a shorter name."),
  email: z.email("Please enter an email address I can reply to.").max(200),
  topic: z.enum(topics, "Please choose a topic."),
  message: z
    .string()
    .trim()
    .min(20, "A sentence or two more would help (at least 20 characters).")
    .max(4000, "Please keep it under 4,000 characters."),
});

export type ContactField = keyof z.infer<typeof contactSchema>;

export interface ContactState {
  status: "idle" | "sent" | "invalid" | "failed";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
}
