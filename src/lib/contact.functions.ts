import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact-schema";
import { saveContactMessage } from "./contact.server";

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const ok = await saveContactMessage(data);
    return { ok };
  });
