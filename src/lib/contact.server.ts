import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import type { ContactInput } from "./contact-schema";

export async function saveContactMessage(input: ContactInput): Promise<boolean> {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) {
    console.error("Contact form: backend is not configured");
    return false;
  }

  const client = createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      // Opaque sb_ keys aren't JWTs; send only apikey, not the default Authorization bearer.
      fetch: (request, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(request, { ...init, headers });
      },
    },
  });

  // No .select(): visitors may add messages but never read them back.
  const { error } = await client.from("contact_messages").insert({
    full_name: input.fullName,
    email: input.email,
    subject: input.subject,
    message: input.message,
    language: input.language,
  });

  if (error) {
    console.error("Contact form: could not save message", error.code, error.message);
    return false;
  }
  return true;
}
