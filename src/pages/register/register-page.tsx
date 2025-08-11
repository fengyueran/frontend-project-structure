import React from 'react'
import { Link, Navigate } from 'react-router-dom'

import styles from './register-page.module.css'

import { RegisterForm } from '@/features/user-auth'
import { useAuth } from '@/features/user-auth'
import { ROUTES } from '@/shared/config'

/**
 * 注册页面组件
 */
export const RegisterPage: React.FC = () => {
  const { isAuthenticated, loading } = useAuth()

  // 如果用户已登录，重定向到首页
  if (isAuthenticated) {
    return <Navigate to={ROUTES.HOME} replace />
  }

  return (
    <div className={styles.registerPage}>
      <div className={styles.registerContainer}>
        <div className={styles.registerHeader}>
          <h1 className={styles.registerTitle}>创建账户</h1>
          <p className={styles.registerSubtitle}>加入我们，开始您的购物之旅</p>
        </div>

        <div className={styles.registerFormContainer}>
          <RegisterForm />
        </div>

        <div className={styles.registerFooter}>
          <p className={styles.loginPrompt}>
            已有账户？
            <Link to="/login" className={styles.loginLink}>
              立即登录
            </Link>
          </p>

          <div className={styles.termsNotice}>
            <p className={styles.termsText}>
              注册即表示您同意我们的
              <Link to="/terms" className={styles.termsLink}>
                服务条款
              </Link>
              和
              <Link to="/privacy" className={styles.privacyLink}>
                隐私政策
              </Link>
            </p>
          </div>
        </div>
      </div>

      {loading && (
        <div className={styles.registerLoadingOverlay}>
          <div className={styles.loadingSpinner}></div>
        </div>
      )}
    </div>
  )
}
