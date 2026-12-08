import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = {
  fullName: "Said B.",
  email: "visitor@example.com",
  subject: "Partnership",
  message: "We would like to propose a joint study.",
  language: "ar",
};

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("refuses an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("refuses an empty name, subject or message", () => {
    expect(contactSchema.safeParse({ ...valid, fullName: " " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, subject: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "short" }).success).toBe(false);
  });

  it("refuses a language the site does not offer", () => {
    expect(contactSchema.safeParse({ ...valid, language: "de" }).success).toBe(false);
  });
});
