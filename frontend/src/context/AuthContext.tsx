import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: number
  username: string
  email: string
  role: 'ADMIN' | 'ORGANIZER' | 'PLAYER'
}

interface AuthContextType {
  user: User | null
  token: string | null
  login: (token: string) => void
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))

  useEffect(() => {
    if (token) {
      try {
        // Simple JWT decode function
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        
        const decoded: any = JSON.parse(jsonPayload);
        
        // Handle both old and new JWT token structures
        const userId = decoded.userId || decoded.id || decoded.sub
        const username = decoded.sub || decoded.username
        const email = decoded.email || decoded.userEmail
        const role = decoded.role || decoded.authorities || 'PLAYER'

        // Clean up role format (remove "ROLE_" prefix if present)
        const cleanRole = role.replace('ROLE_', '')

        setUser({
          id: userId,
          username: username,
          email: email,
          role: cleanRole
        })
      } catch (error) {
        console.error('Invalid token:', error)
        logout()
      }
    }
  }, [token])

  const login = (newToken: string) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  const value = {
    user,
    token,
    login,
    logout,
    isAuthenticated: !!user
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
