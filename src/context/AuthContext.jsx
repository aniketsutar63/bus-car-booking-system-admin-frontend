import { createContext, useContext, useState, useCallback } from 'react'
import * as authApi from '../api/authApi'

const AuthContext = createContext(null)

function readStored() {
  const raw = localStorage.getItem('wp_admin_auth')
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(readStored)

  const persist = (data) => {
    localStorage.setItem('wp_admin_auth', JSON.stringify(data))
    setAuth(data)
  }

  const loginAsAdmin = useCallback(async (identifier, password) => {
    const { data } = await authApi.loginAdmin({ identifier, password })
    persist({ ...data, isAdmin: true })
    return data
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('wp_admin_auth')
    setAuth(null)
  }, [])

  const value = {
    auth,
    isAuthenticated: !!auth?.token,
    loginAsAdmin,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
