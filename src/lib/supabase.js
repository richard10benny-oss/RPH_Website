import { createClient } from '@supabase/supabase-js'

// Both values are compiled into the browser bundle, which is what the VITE_
// prefix means. The publishable key is designed for that: it identifies the
// project and grants nothing. Every real protection is a row level security
// policy in the database, not a secret kept here.
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// A build without credentials still has to run -- local work on the public
// pages should not require a Supabase project. `isConfigured` lets the UI say
// so plainly instead of throwing somewhere confusing.
export const isConfigured = Boolean(url && key)

if (!isConfigured && import.meta.env.DEV) {
  console.warn(
    '[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are not set. ' +
      'Sign-in is disabled; the public pages work as normal.',
  )
}

export const supabase = isConfigured
  ? createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        // Explicit rather than relying on the library default. With the
        // implicit flow the access token comes back in the URL fragment,
        // where it can end up in browser history. PKCE returns a one-time
        // code instead and exchanges it for the token.
        flowType: 'pkce',
      },
    })
  : null
