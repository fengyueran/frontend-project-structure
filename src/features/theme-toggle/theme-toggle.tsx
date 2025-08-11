import styles from './theme-toggle.module.css'

import { Button } from '@/shared/ui'

interface ThemeToggleProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  // 通过 props 接收主题状态和切换函数，避免直接依赖 app 层
  theme: 'light' | 'dark'
  onToggle: () => void
}

export function ThemeToggle({
  className,
  size = 'md',
  showLabel = false,
  theme,
  onToggle,
}: ThemeToggleProps) {
  const handleToggle = () => {
    onToggle()
  }

  const isDark = theme === 'dark'
  const icon = isDark ? '☀️' : '🌙'
  const label = isDark ? '切换到浅色模式' : '切换到深色模式'

  return (
    <Button
      onClick={handleToggle}
      className={`${styles.themeToggle} ${styles[`size-${size}`]} ${className || ''}`}
      title={label}
      aria-label={label}
    >
      <span className={styles.icon} role="img" aria-hidden="true">
        {icon}
      </span>
      {showLabel && <span className={styles.label}>{isDark ? '浅色' : '深色'}</span>}
    </Button>
  )
}
