import React, { useState } from 'react'
import { useAuth } from '../lib/hooks/use-auth'
import styles from './register-form.module.css'

interface RegisterFormProps {
  onSuccess?: () => void
  onCancel?: () => void
}

interface RegisterFormData {
  username: string
  email: string
  password: string
  confirmPassword: string
  firstName?: string
  lastName?: string
  phone?: string
}

interface FormErrors {
  username?: string
  email?: string
  password?: string
  confirmPassword?: string
  firstName?: string
  lastName?: string
  phone?: string
  general?: string
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSuccess, onCancel }) => {
  const { register, loading, error, clearError } = useAuth()

  const [formData, setFormData] = useState<RegisterFormData>({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)

  // 表单验证
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // 用户名验证
    if (!formData.username.trim()) {
      newErrors.username = '请输入用户名'
    } else if (formData.username.length < 3) {
      newErrors.username = '用户名长度至少3位'
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      newErrors.username = '用户名只能包含字母、数字和下划线'
    }

    // 邮箱验证
    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱地址'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址'
    }

    // 密码验证
    if (!formData.password) {
      newErrors.password = '请输入密码'
    } else if (formData.password.length < 8) {
      newErrors.password = '密码长度至少8位'
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = '密码必须包含大小写字母和数字'
    }

    // 确认密码验证
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = '请确认密码'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致'
    }

    // 姓名验证（可选）
    if (formData.firstName && formData.firstName.length > 50) {
      newErrors.firstName = '名字长度不能超过50个字符'
    }

    if (formData.lastName && formData.lastName.length > 50) {
      newErrors.lastName = '姓氏长度不能超过50个字符'
    }

    // 手机号验证（可选）
    if (formData.phone && !/^1[3-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = '请输入有效的手机号码'
    }

    // 服务条款验证
    if (!acceptTerms) {
      newErrors.general = '请同意服务条款和隐私政策'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // 处理输入变化
  const handleInputChange =
    (field: keyof RegisterFormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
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
      // 准备提交数据
      const submitData = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName || undefined,
        lastName: formData.lastName || undefined,
        phone: formData.phone || undefined,
      }

      await register(submitData)
      onSuccess?.()
    } catch (err) {
      // 错误已经在 useAuth hook 中处理
      console.error('Register failed:', err)
    }
  }

  return (
    <div className={styles.registerForm}>
      <div className={styles.registerFormHeader}>
        <h2 className={styles.registerFormTitle}>用户注册</h2>
        <p className={styles.registerFormSubtitle}>创建您的新账户</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.registerFormForm}>
        {/* 用户名输入 */}
        <div className={styles.formField}>
          <label htmlFor="username" className={styles.formFieldLabel}>
            用户名 *
          </label>
          <input
            id="username"
            type="text"
            value={formData.username}
            onChange={handleInputChange('username')}
            className={`${styles.formFieldInput} ${
              errors.username ? styles.formFieldInputError : ''
            }`}
            placeholder="请输入用户名"
            disabled={loading}
          />
          {errors.username && <span className={styles.formFieldError}>{errors.username}</span>}
        </div>

        {/* 邮箱输入 */}
        <div className={styles.formField}>
          <label htmlFor="email" className={styles.formFieldLabel}>
            邮箱地址 *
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

        {/* 姓名输入 */}
        <div className={styles.formFieldGroup}>
          <div className={styles.formField}>
            <label htmlFor="firstName" className={styles.formFieldLabel}>
              名字
            </label>
            <input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleInputChange('firstName')}
              className={`${styles.formFieldInput} ${
                errors.firstName ? styles.formFieldInputError : ''
              }`}
              placeholder="请输入名字"
              disabled={loading}
            />
            {errors.firstName && <span className={styles.formFieldError}>{errors.firstName}</span>}
          </div>
        </div>

        {/* 手机号输入 */}
        <div className={styles.formField}>
          <label htmlFor="phone" className={styles.formFieldLabel}>
            手机号码
          </label>
          <input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={handleInputChange('phone')}
            className={`${styles.formFieldInput} ${errors.phone ? styles.formFieldInputError : ''}`}
            placeholder="请输入手机号码"
            disabled={loading}
          />
          {errors.phone && <span className={styles.formFieldError}>{errors.phone}</span>}
        </div>

        {/* 密码输入 */}
        <div className={styles.formField}>
          <label htmlFor="password" className={styles.formFieldLabel}>
            密码 *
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
          <div className={styles.formFieldHint}>密码必须至少8位，包含大小写字母和数字</div>
        </div>

        {/* 确认密码输入 */}
        <div className={styles.formField}>
          <label htmlFor="confirmPassword" className={styles.formFieldLabel}>
            确认密码 *
          </label>
          <div className={styles.formFieldInputWrapper}>
            <input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleInputChange('confirmPassword')}
              className={`${styles.formFieldInput} ${
                errors.confirmPassword ? styles.formFieldInputError : ''
              }`}
              placeholder="请再次输入密码"
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className={styles.formFieldTogglePassword}
              disabled={loading}
            >
              {showConfirmPassword ? '隐藏' : '显示'}
            </button>
          </div>
          {errors.confirmPassword && (
            <span className={styles.formFieldError}>{errors.confirmPassword}</span>
          )}
        </div>

        {/* 服务条款 */}
        <div className={styles.formField}>
          <label className={styles.formFieldCheckbox}>
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => {
                setAcceptTerms(e.target.checked)
                if (errors.general) {
                  setErrors((prev) => ({ ...prev, general: undefined }))
                }
              }}
              disabled={loading}
            />
            <span className={styles.formFieldCheckboxText}>
              我同意{' '}
              <a href="#" className={styles.formFieldLink}>
                服务条款
              </a>{' '}
              和{' '}
              <a href="#" className={styles.formFieldLink}>
                隐私政策
              </a>
            </span>
          </label>
        </div>

        {/* 全局错误信息 */}
        {(error || errors.general) && (
          <div className={styles.registerFormError}>{error || errors.general}</div>
        )}

        {/* 操作按钮 */}
        <div className={styles.registerFormActions}>
          <button
            type="submit"
            disabled={loading}
            className={`${styles.btn} ${styles.btnPrimary} ${styles.btnFullWidth}`}
          >
            {loading ? '注册中...' : '注册'}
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
        <div className={styles.registerFormLinks}>
          <a href="#" className={styles.registerFormLink}>
            已有账户？立即登录
          </a>
        </div>
      </form>
    </div>
  )
}
