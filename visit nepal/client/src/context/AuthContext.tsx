import { createContext, useContext, useState, type ReactNode } from 'react'
import type { AuthUser } from '../services/authService'

type AuthContextValue = {
  user: AuthUser | null
  accessToken: string | null
  setSession: (user: AuthUser, accessToken: string) => void
  clearSession: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)

  function setSession(u: AuthUser, token: string) {
    setUser(u)
    setAccessToken(token)
  }
  function clearSession() {
    setUser(null)
    setAccessToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, accessToken, setSession, clearSession }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
