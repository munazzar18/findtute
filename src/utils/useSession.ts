'use client'
import { useEffect, useState } from 'react'

export interface SessionUser {
  username?: string
  role?: string
}

// One request per page load, shared by every component that needs it.
let sessionPromise: Promise<SessionUser | null> | null = null

const loadSession = () => {
  if (!sessionPromise) {
    sessionPromise = fetch('/api/session', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data) => data.user ?? null)
      .catch(() => null)
  }
  return sessionPromise
}

/**
 * The logged-in user for static pages. `undefined` while loading, `null` when signed out.
 * Lets the marketing pages be prerendered instead of reading cookies on the server.
 */
export const useSession = () => {
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined)
  useEffect(() => {
    let active = true
    loadSession().then((u) => active && setUser(u))
    return () => {
      active = false
    }
  }, [])
  return user
}
