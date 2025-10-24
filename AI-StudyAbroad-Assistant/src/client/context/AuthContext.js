// src/client/context/AuthContext.js
import React, {createContext, useState, useContext, useEffect} from 'react'
import {authAPI} from '../utils/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('studyAbroadToken')
      if (token) {
        const userData = await authAPI.verifyToken()
        setUser(userData)
      }
    } catch (error) {
      localStorage.removeItem('studyAbroadToken')
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      const {user: userData, token} = await authAPI.login(email, password)
      localStorage.setItem('studyAbroadToken', token)
      setUser(userData)
      return {success: true}
    } catch (error) {
      return {success: false, error: error.message}
    }
  }

  const signup = async userData => {
    try {
      const {user: newUser, token} = await authAPI.signup(userData)
      localStorage.setItem('studyAbroadToken', token)
      setUser(newUser)
      return {success: true}
    } catch (error) {
      return {success: false, error: error.message}
    }
  }

  const logout = () => {
    localStorage.removeItem('studyAbroadToken')
    setUser(null)
  }

  const value = {
    user,
    login,
    signup,
    logout,
    loading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
