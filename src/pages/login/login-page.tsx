import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import './login-page.css'

import { LoginForm } from '@/features/user-auth'

/**
 * 登录页面组件
 */
export const LoginPage: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  // 获取重定向路径，默认为首页
  const from = location.state?.from?.pathname || '/'

  // 登录成功后的处理
  const handleLoginSuccess = () => {
    navigate(from, { replace: true })
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1 className="login-title">欢迎回来</h1>
          <p className="login-subtitle">请登录您的账户</p>
        </div>

        <div className="login-form-container">
          <LoginForm onSuccess={handleLoginSuccess} />
        </div>

        <div className="login-footer">
          <p className="register-prompt">
            还没有账户？
            <Link to="/register" className="register-link">
              立即注册
            </Link>
          </p>

          <div className="forgot-password">
            <Link to="/forgot-password" className="forgot-password-link">
              忘记密码？
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
