import { createClient } from "@supabase/supabase-js";
import type { Database } from "./supa-types";

const supaBaseURL = import.meta.env.VITE_PUBLIC_SUPABASE_URL as string;
const supaBaseAnonKEY = import.meta.env
  .VITE_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY as string;

export const supabase = createClient<Database>(supaBaseURL, supaBaseAnonKEY);
