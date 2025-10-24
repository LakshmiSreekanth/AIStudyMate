// src/client/App.jsx
import React, {useState, useEffect} from 'react'
import {AuthProvider, useAuth} from './context/AuthContext'
import {ChatProvider} from './context/ChatContext'
import Header from './components/layout/Header'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import Dashboard from './pages/Dashboard'
import Chat from './pages/Chat'
import History from './pages/History'
import Landing from './pages/Landing'
import './styles/globals.css'

const AppContent = () => {
  const {user, loading} = useAuth()
  const [currentPage, setCurrentPage] = useState('landing')

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white text-lg">
            Loading your AI Study Assistant...
          </p>
        </div>
      </div>
    )
  }

  if (!user && currentPage === 'landing') {
    return <Landing onGetStarted={() => setCurrentPage('login')} />
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700">
        <Header />
        <div className="container mx-auto px-4 py-8">
          {currentPage === 'login' ? (
            <Login onSwitchToSignup={() => setCurrentPage('signup')} />
          ) : (
            <Signup onSwitchToLogin={() => setCurrentPage('login')} />
          )}
        </div>
      </div>
    )
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onOpenChat={setCurrentPage} />
      case 'chat':
        return <Chat onBack={() => setCurrentPage('dashboard')} />
      case 'history':
        return <History onBack={() => setCurrentPage('dashboard')} />
      default:
        return <Dashboard onOpenChat={setCurrentPage} />
    }
  }

  return (
    <ChatProvider>
      <div className="min-h-screen bg-gray-50">
        <Header
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          user={user}
        />
        <main className="pt-16">{renderPage()}</main>
      </div>
    </ChatProvider>
  )
}

const App = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
)

export default App
