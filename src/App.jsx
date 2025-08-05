import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import Dashboard from './components/Dashboard'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import AboutUs from './components/AboutUs'
import Blog from './components/Blog'
import Footer from './components/Footer'
import Auth from './components/Auth'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [currentPage, setCurrentPage] = useState('home')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        console.log('Loaded user from localStorage:', userData)
        setUser(userData)
        // Don't auto-redirect, let user navigate manually
      } catch (error) {
        console.error('Error parsing saved user data:', error)
        localStorage.removeItem('user') // Clear corrupted data
      }
    }
    setIsLoading(false)
  }, [])

  const handleAuthSuccess = (userData) => {
    console.log('Auth success:', userData)
    setUser(userData)
    setCurrentPage('dashboard')
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    setCurrentPage('home')
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'auth':
        return <Auth onAuthSuccess={handleAuthSuccess} />
      case 'dashboard':
        if (!user) {
          console.error('Dashboard accessed without user data')
          setCurrentPage('auth')
          return <Auth onAuthSuccess={handleAuthSuccess} />
        }
        return <Dashboard user={user} onLogout={handleLogout} onNavigateHome={setCurrentPage} />
      default:
        return (
          <>
            <Hero />
            <HowItWorks />
            <Testimonials />
            <Pricing />
          </>
        )
    }
  }

  // Show loading screen while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white font-bold text-2xl">G</span>
          </div>
          <div className="text-xl font-semibold text-gray-700">Loading GrowWith...</div>
          <div className="mt-2 text-gray-500">Please wait</div>
        </div>
      </div>
    )
  }

  // If user is not authenticated and trying to access dashboard, show auth
  if (!user && currentPage === 'dashboard') {
    return <Auth onAuthSuccess={handleAuthSuccess} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {currentPage === 'home' && (
        <Navbar 
          isMenuOpen={isMenuOpen} 
          setIsMenuOpen={setIsMenuOpen}
          user={user}
          onAuth={() => setCurrentPage('auth')}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
        />
      )}
      
      <main>
        {renderPage()}
      </main>
      
      {currentPage === 'home' && <Footer />}
    </div>
  )
}

export default App
