import { useCallback, useEffect, useState } from 'react'
import { isConfigured, supabase } from './supabase'

// Reads a table through Supabase and keeps it in component state.
//
// Row level security decides what comes back, not this hook: an anonymous
// visitor and a council member run the same query and the database returns
// what each is allowed to see. There is deliberately no permission check here,
// because a check in the browser is a courtesy, not a control.
//
// Without Supabase credentials the hook returns an empty list rather than
// throwing, so the public pages still build and run locally.
export function useTable(table, { order = null, ascending = true } = {}) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(isConfigured)
  const [error, setError] = useState(null)
  const [nonce, setNonce] = useState(0)

  // Bumping the nonce re-runs the effect. Fetching lives entirely inside the
  // effect so every request can be cancelled on unmount -- otherwise a reply
  // arriving after the user has navigated away sets state on a dead component.
  const reload = useCallback(() => setNonce((n) => n + 1), [])

  useEffect(() => {
    if (!isConfigured) return undefined
    let cancelled = false

    ;(async () => {
      let q = supabase.from(table).select('*')
      if (order) q = q.order(order, { ascending })

      const { data, error: queryError } = await q
      if (cancelled) return

      if (queryError) {
        setError(queryError.message)
        setRows([])
      } else {
        setError(null)
        setRows(data ?? [])
      }
      setLoading(false)
    })()

    return () => {
      cancelled = true
    }
  }, [table, order, ascending, nonce])

  return { rows, loading, error, reload }
}

// Writes go straight to Supabase. A refused write means a policy said no;
// surface that rather than pretending it worked.
export async function insertRow(table, values) {
  if (!isConfigured) return { error: 'Sign-in is not configured on this build.' }
  const { data, error } = await supabase.from(table).insert(values).select().single()
  return { data, error: error?.message ?? null }
}

export async function updateRow(table, id, values) {
  if (!isConfigured) return { error: 'Sign-in is not configured on this build.' }
  const { data, error } = await supabase.from(table).update(values).eq('id', id).select().single()
  return { data, error: error?.message ?? null }
}

export async function deleteRow(table, id) {
  if (!isConfigured) return { error: 'Sign-in is not configured on this build.' }
  const { error } = await supabase.from(table).delete().eq('id', id)
  return { error: error?.message ?? null }
}
