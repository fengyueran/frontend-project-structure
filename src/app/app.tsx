import { useState, Suspense } from 'react'
import { useRoutes } from 'react-router-dom'

import { routes } from './routing'
import { AppProviders, useTheme } from './providers'

import './styles/globals.css'
import './styles/themes/default.css'
import './styles/themes/dark.css'

import { Header } from '@/widgets/header'
import { ShoppingCart } from '@/features/shopping-cart'

function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const routing = useRoutes(routes)

  const PageLoadingFallback = () => (
    <div
      className="loading"
      style={{
        padding: '20px',
        textAlign: 'center',
        minHeight: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div>
        <div>页面加载中...</div>
      </div>
    </div>
  )

  return (
    <div className="app">
      <Header onOpenCart={() => setIsCartOpen(true)} theme={theme} onThemeToggle={toggleTheme} />
      <Suspense fallback={<PageLoadingFallback />}>{routing}</Suspense>
      <ShoppingCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  )
}

export function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  )
}
