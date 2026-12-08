import { z } from "zod";

import { LANGUAGE_CODES } from "./i18n/translations";

// Shared by the form (to show errors) and the server (to refuse bad input).
// Limits mirror the database rule on contact_messages.
export const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().max(255).email(),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(10).max(2000),
  language: z.enum(LANGUAGE_CODES),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = "fullName" | "email" | "subject" | "message";
