import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { ContactInput } from "./contact-schema";

// Client-only: this uses createClientOnlyFn to ensure it only runs in browser
// and returns undefined on server (SS-safe)
export const saveContactMessage = createClientOnlyFn(
  async (input: ContactInput): Promise<boolean> => {
    const url = process.env.VITE_SUPABASE_URL;
    const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) {
      console.error("Contact form: backend is not configured");
      return false;
    }

    const client = createClient<Database>(url, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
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
);