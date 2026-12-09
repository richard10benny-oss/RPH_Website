import { useCallback, useEffect, useMemo, useState } from 'react'
import { isConfigured, supabase } from '../lib/supabase'
import { AuthContext } from './useAuth'

// Shape kept identical to the previous local implementation -- { id, email,
// role, name } -- so can() and every guarded route keep working unchanged.
// `role` comes from the profiles table, never from anything the browser can
// set: a tampered client would simply be refused by RLS.
function toUser(session, profile) {
  if (!session?.user || !profile) return null
  return {
    id: session.user.id,
    email: session.user.email,
    role: profile.role,
    name: profile.name,
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // Restoring a Supabase session is asynchronous, unlike the old localStorage
  // read. Without this flag the guards would bounce a signed-in user to
  // /login for the first few hundred milliseconds of every page load.
  const [loading, setLoading] = useState(isConfigured)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isConfigured) return undefined
    let cancelled = false

    async function resolve(session) {
      if (!session?.user) {
        if (!cancelled) {
          setUser(null)
          setLoading(false)
        }
        return
      }

      // RLS limits this to the caller's own row, so no filter is needed for
      // correctness -- but being explicit documents the intent.
      const { data, error: profileError } = await supabase
        .from('profiles')
        .select('name, role')
        .eq('id', session.user.id)
        .maybeSingle()

      if (cancelled) return

      if (profileError || !data) {
        // Signed in to Google but no profile row: the signup trigger rejected
        // the address. Sign out so the app does not sit in a half-authenticated
        // state where the session exists but nothing works.
        setError('Please sign in with your IIT Kharagpur account.')
        setUser(null)
        setLoading(false)
        await supabase.auth.signOut()
        return
      }

      setUser(toUser(session, data))
      setLoading(false)
    }

    supabase.auth.getSession().then(({ data }) => resolve(data.session))

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      resolve(session)
    })

    return () => {
      cancelled = true
      sub.subscription.unsubscribe()
    }
  }, [])

  const signIn = useCallback(async () => {
    if (!isConfigured) return
    setError('')
    // No `hd` hint: the warden is on @iitkgp.ac.in while students are on
    // @kgpian.iitkgp.ac.in, and hd accepts only one domain -- it would lock
    // the warden out. The signup trigger enforces both domains instead.
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/login`,
        queryParams: { prompt: 'select_account' },
      },
    })
    if (oauthError) setError('Could not start sign-in. Please try again.')
  }, [])

  const logout = useCallback(async () => {
    if (!isConfigured) return
    await supabase.auth.signOut()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, loading, error, setError, signIn, logout, loginAvailable: isConfigured }),
    [user, loading, error, signIn, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
