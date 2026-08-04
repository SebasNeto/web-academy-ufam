'use client'

import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface AuthContextData {
  email: string | null
  login: (email: string) => void
  logout: () => void
}

interface AuthProviderProps {
  children: ReactNode
}

const AuthContext = createContext<AuthContextData>({
  email: null,
  login: () => ({}),
  logout: () => ({}),
})

export function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter()
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    queueMicrotask(() => setEmail(storedUser))
  }, [])

  const login = (userEmail: string): void => {
    setEmail(userEmail)
    localStorage.setItem('user', userEmail)
    router.push('/')
  }

  const logout = (): void => {
    setEmail(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ email, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  return useContext(AuthContext)
}
