import { createContext } from 'react'

// 主题类型定义
export type Theme = 'light' | 'dark'

// 主题上下文类型
export interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

// 创建主题上下文
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)