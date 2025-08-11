import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ThunkDispatch, Action } from '@reduxjs/toolkit'
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux'
import { useTranslation } from 'react-i18next'

import styles from './header.module.css'

import { ThemeToggle } from '@/features/theme-toggle'
import { type ShoppingCartState } from '@/features/shopping-cart'
import { LanguageSwitcher } from '@/features/language-switcher'
import { logout } from '@/entities/user'
import { type AuthState } from '@/entities/user'
import { APP_CONFIG } from '@/shared/config'
import { IMAGES, ICONS } from '@/shared/assets'

const useAppSelector: TypedUseSelectorHook<{
  shoppingCart: ShoppingCartState
  userAuth: AuthState
}> = useSelector

type ProductListDispatch = ThunkDispatch<ShoppingCartState, unknown, Action>
const useAppDispatch = () => useDispatch<ProductListDispatch>()

interface HeaderProps {
  onOpenCart?: () => void
  // 通过 props 接收主题状态，避免直接依赖 app 层
  theme?: 'light' | 'dark'
  onThemeToggle?: () => void
}

export function Header({ onOpenCart, theme = 'light', onThemeToggle }: HeaderProps) {
  const dispatch = useAppDispatch()
  const { t } = useTranslation()
  const { totalItems } = useAppSelector((state) => state.shoppingCart)
  const { isAuthenticated, user } = useAppSelector((state) => state.userAuth)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          {/* 使用全局 Logo */}
          <img src={IMAGES.LOGO} alt="Logo" className={styles.logoImage} />
          {APP_CONFIG.APP_NAME}
        </Link>

        {/* 移动端菜单按钮 - 使用全局图标 */}
        <button className={styles.mobileMenuBtn} onClick={toggleMobileMenu} aria-label="切换菜单">
          <img
            src={isMobileMenuOpen ? ICONS.CLOSE : ICONS.MENU}
            alt={isMobileMenuOpen ? '关闭菜单' : '打开菜单'}
            className={styles.mobileMenuIcon}
          />
        </button>

        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
          <Link to="/" className={styles.navLink}>
            <img src={ICONS.HOME} alt="Home" className={styles.navIcon} />
            {t('nav.home')}
          </Link>
          <div className={styles.navDropdown}>
            <Link to="/products" className={styles.navLink}>
              {t('nav.products')}
            </Link>
          </div>

          <Link to="/orders" className={styles.navLink}>
            {t('nav.orders')}
          </Link>
        </nav>

        <div className={styles.rightSection}>
          {/* 语言切换按钮 */}
          <LanguageSwitcher />
          {/* 主题切换按钮 */}
          {onThemeToggle && <ThemeToggle size="sm" theme={theme} onToggle={onThemeToggle} />}

          {isAuthenticated ? (
            <>
              <span className={styles.userInfo}>
                {t('user.greeting', { name: user?.username ?? t('user.defaultName') })}
              </span>
              <button
                className={`${styles.btn} ${styles.btnSecondary}`}
                onClick={() => dispatch(logout())}
              >
                {t('auth.logout')}
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className={`${styles.btn} ${styles.btnSecondary}`}>
                  {t('auth.login')}
                </button>
              </Link>
              <Link to="/register">
                <button className={`${styles.btn} ${styles.btnPrimary}`}>
                  {t('auth.register')}
                </button>
              </Link>
            </>
          )}
          <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={onOpenCart}>
            {/* 使用全局购物车图标 */}
            <img src={ICONS.CART} alt="Cart" className={styles.actionIcon} />
            {t('cart.title', { count: totalItems })}
          </button>
        </div>
      </div>
    </header>
  )
}
