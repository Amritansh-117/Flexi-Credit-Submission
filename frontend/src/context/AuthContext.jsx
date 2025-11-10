import { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    const init = async () => {
      if (!token) return
      try {
        const res = await api.get('/auth/me')
        setUser(res.data)
      } catch {
        logout()
      }
    }
    init()
  }, [token])

  const login = async ({ email, password }) => {
    const res = await api.post('/auth/login', { email, password })
    localStorage.setItem('token', res.data.token)
    setToken(res.data.token)
    setUser({ _id: res.data._id, name: res.data.name, email: res.data.email })
    navigate('/')
  }

  const signup = async ({ name, email, password }) => {
    const res = await api.post('/auth/signup', { name, email, password })
    localStorage.setItem('token', res.data.token)
    setToken(res.data.token)
    setUser({ _id: res.data._id, name: res.data.name, email: res.data.email })
    navigate('/')
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
    navigate('/login')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
