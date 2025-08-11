import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemeContext, type Theme, type ThemeContextType } from './theme-context'

const APP_STORAGE_KEYS = {
  THEME: 'theme',
}

// ThemeProvider 组件属性
interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: Theme
}

// 主题提供者组件
export function ThemeProvider({ children, defaultTheme = 'light' }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => {
    // 从localStorage读取保存的主题，如果没有则使用默认主题
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem(APP_STORAGE_KEYS.THEME) as Theme
      return savedTheme || defaultTheme
    }
    return defaultTheme
  })

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
    // 保存到localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(APP_STORAGE_KEYS.THEME, newTheme)
    }
  }

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  // 应用主题到document
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme)
    }
  }, [theme])

  const value: ThemeContextType = {
    theme,
    setTheme,
    toggleTheme,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
