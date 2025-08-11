import React, { useState } from 'react'
import { useAuth } from '../lib/hooks/use-auth'
import styles from './login-form.module.css'

interface LoginFormProps {
  onSuccess?: () => void
  onCancel?: () => void
}

interface LoginFormData {
  email: string
  password: string
}

interface FormErrors {
  email?: string
  password?: string
  general?: string
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess, onCancel }) => {
  const { login, loading, error, clearError } = useAuth()

  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [showPassword, setShowPassword] = useState(false)

  // 表单验证
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // 邮箱验证
    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱地址'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址'
    }

    // 密码验证
    if (!formData.password) {
      newErrors.password = '请输入密码'
    } else if (formData.password.length < 6) {
      newErrors.password = '密码长度至少6位'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // 处理输入变化
  const handleInputChange =
    (field: keyof LoginFormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }))

      // 清除对应字段的错误
      if (errors[field]) {
        setErrors((prev) => ({
          ...prev,
          [field]: undefined,
        }))
      }

      // 清除全局错误
      if (error) {
        clearError()
      }
    }

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    try {
      await login(formData)
      onSuccess?.()
    } catch (err) {
      // 错误已经在 useAuth hook 中处理
      console.error('Login failed:', err)
    }
  }

  return (
    <div className={styles.loginForm}>
      <div className={styles.loginFormHeader}>
        <h2 className={styles.loginFormTitle}>用户登录</h2>
        <p className={styles.loginFormSubtitle}>请输入您的账户信息</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.loginFormForm}>
        {/* 邮箱输入 */}
        <div className={styles.formField}>
          <label htmlFor="email" className={styles.formFieldLabel}>
            邮箱地址
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange('email')}
            className={`${styles.formFieldInput} ${errors.email ? styles.formFieldInputError : ''}`}
            placeholder="请输入邮箱地址"
            disabled={loading}
          />
          {errors.email && <span className={styles.formFieldError}>{errors.email}</span>}
        </div>

        {/* 密码输入 */}
        <div className={styles.formField}>
          <label htmlFor="password" className={styles.formFieldLabel}>
            密码
          </label>
          <div className={styles.formFieldInputWrapper}>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleInputChange('password')}
              className={`${styles.formFieldInput} ${
                errors.password ? styles.formFieldInputError : ''
              }`}
              placeholder="请输入密码"
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={styles.formFieldTogglePassword}
              disabled={loading}
            >
              {showPassword ? '隐藏' : '显示'}
            </button>
          </div>
          {errors.password && <span className={styles.formFieldError}>{errors.password}</span>}
        </div>

        {/* 全局错误信息 */}
        {error && <div className={styles.loginFormError}>{error}</div>}

        {/* 操作按钮 */}
        <div className={styles.loginFormActions}>
          <button
            type="submit"
            disabled={loading}
            className={`${styles.btn} ${styles.btnPrimary} ${styles.btnFullWidth}`}
          >
            {loading ? '登录中...' : '登录'}
          </button>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className={`${styles.btn} ${styles.btnSecondary} ${styles.btnFullWidth}`}
            >
              取消
            </button>
          )}
        </div>

        {/* 附加链接 */}
        <div className={styles.loginFormLinks}>
          <a href="#" className={styles.loginFormLink}>
            忘记密码？
          </a>
          <a href="#" className={styles.loginFormLink}>
            还没有账户？立即注册
          </a>
        </div>
      </form>
    </div>
  )
}
