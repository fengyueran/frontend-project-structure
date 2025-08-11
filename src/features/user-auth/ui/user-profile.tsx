import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updateUserProfile, clearError } from '@/entities/user'
import type { AuthUser as User } from '@/entities/user'

interface UserProfileProps {
  onSave?: (user: User) => void
  onCancel?: () => void
  readonly?: boolean
}

interface ProfileFormData {
  username: string
  email: string
  firstName: string
  lastName: string
  phone: string
  address: {
    street: string
    city: string
    province: string
    postalCode: string
    country: string
  }
  preferences: {
    language: string
    currency: string
    notifications: {
      email: boolean
      sms: boolean
      push: boolean
    }
  }
}

interface FormErrors {
  username?: string
  email?: string
  firstName?: string
  lastName?: string
  phone?: string
  street?: string
  city?: string
  province?: string
  postalCode?: string
  country?: string
}

export const UserProfile: React.FC<UserProfileProps> = ({ onSave, onCancel, readonly = false }) => {
  const dispatch = useDispatch()
  const { user, loading, error } = useSelector((state: RootState) => state.userAuth)

  const [isEditing, setIsEditing] = useState(!readonly)
  const [formData, setFormData] = useState<ProfileFormData>({
    username: '',
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: {
      street: '',
      city: '',
      province: '',
      postalCode: '',
      country: '中国',
    },
    preferences: {
      language: 'zh-CN',
      currency: 'CNY',
      notifications: {
        email: true,
        sms: false,
        push: true,
      },
    },
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [hasChanges, setHasChanges] = useState(false)

  // 初始化表单数据
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || '',
        email: user.email || '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
        address: user.address?.[0] || {
          street: '',
          city: '',
          province: '',
          postalCode: '',
          country: '中国',
        },
        preferences: user.preferences || {
          language: 'zh-CN',
          currency: 'CNY',
          notifications: {
            email: true,
            sms: false,
            push: true,
          },
        },
      })
    }
  }, [user])

  // 表单验证
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // 用户名验证
    if (!formData.username.trim()) {
      newErrors.username = '请输入用户名'
    } else if (formData.username.length < 3) {
      newErrors.username = '用户名长度至少3位'
    }

    // 邮箱验证
    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱地址'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址'
    }

    // 手机号验证（可选）
    if (formData.phone && !/^1[3-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = '请输入有效的手机号码'
    }

    // 地址验证（可选）
    if (formData.address.postalCode && !/^\d{6}$/.test(formData.address.postalCode)) {
      newErrors.postalCode = '请输入有效的邮政编码'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // 处理输入变化
  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => {
      const newData = { ...prev }

      // 处理嵌套字段
      if (field.includes('.')) {
        const keys = field.split('.')
        let current: Record<string, unknown> = newData as Record<string, unknown>

        for (let i = 0; i < keys.length - 1; i++) {
          current = current[keys[i]] as Record<string, unknown>
        }

        current[keys[keys.length - 1]] = value
      } else {
        ;(newData as Record<string, unknown>)[field] = value
      }

      return newData
    })

    setHasChanges(true)

    // 清除对应字段的错误
    const errorField = field.split('.')[0] as keyof FormErrors
    if (errors[errorField]) {
      setErrors((prev) => ({
        ...prev,
        [errorField]: undefined,
      }))
    }

    // 清除全局错误
    if (error) {
      dispatch(clearError())
    }
  }

  // 处理保存
  const handleSave = async () => {
    if (!validateForm()) {
      return
    }

    try {
      const updatedUser: Partial<User> = {
        username: formData.username,
        email: formData.email,
        firstName: formData.firstName || undefined,
        lastName: formData.lastName || undefined,
        phone: formData.phone || undefined,
        address: formData.address.street ? [formData.address] : undefined,
        preferences: formData.preferences,
      }

      dispatch(updateUserProfile(updatedUser))

      // 模拟API调用
      const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user?.id}`, // 实际项目中应该使用真实的token
        },
        body: JSON.stringify(updatedUser),
      })

      if (!response.ok) {
        throw new Error('更新失败')
      }

      setHasChanges(false)
      setIsEditing(false)
      onSave?.(user!)
    } catch (err) {
      console.error('保存用户资料失败:', err)
    }
  }

  // 处理取消
  const handleCancel = () => {
    if (user) {
      // 重置表单数据
      setFormData({
        username: user.username || '',
        email: user.email || '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
        address: user.address?.[0] || {
          street: '',
          city: '',
          province: '',
          postalCode: '',
          country: '中国',
        },
        preferences: user.preferences || {
          language: 'zh-CN',
          currency: 'CNY',
          notifications: {
            email: true,
            sms: false,
            push: true,
          },
        },
      })
    }

    setErrors({})
    setHasChanges(false)
    setIsEditing(false)
    onCancel?.()
  }

  if (!user) {
    return (
      <div className="user-profile user-profile--empty">
        <p>用户信息不可用</p>
      </div>
    )
  }

  return (
    <div className="user-profile">
      <div className="user-profile__header">
        <div className="user-profile__avatar">
          {user.avatar ? (
            <img src={user.avatar} alt="用户头像" className="user-profile__avatar-img" />
          ) : (
            <div className="user-profile__avatar-placeholder">
              {(formData.firstName || formData.username).charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div className="user-profile__info">
          <h2 className="user-profile__name">
            {formData.firstName || formData.lastName
              ? `${formData.firstName} ${formData.lastName}`.trim()
              : formData.username}
          </h2>
          <p className="user-profile__email">{formData.email}</p>
          <p className="user-profile__last-login">
            最后登录:{' '}
            {'lastLoginTime' in user && typeof user.lastLoginTime === 'string'
              ? new Date(user.lastLoginTime).toLocaleString()
              : '未知'}
          </p>
        </div>

        {!readonly && (
          <div className="user-profile__actions">
            {!isEditing ? (
              <button onClick={() => setIsEditing(true)} className="btn btn--primary">
                编辑资料
              </button>
            ) : (
              <div className="user-profile__edit-actions">
                <button
                  onClick={handleSave}
                  disabled={loading || !hasChanges}
                  className="btn btn--primary"
                >
                  {loading ? '保存中...' : '保存'}
                </button>
                <button onClick={handleCancel} disabled={loading} className="btn btn--secondary">
                  取消
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="user-profile__content">
        {/* 基本信息 */}
        <section className="user-profile__section">
          <h3 className="user-profile__section-title">基本信息</h3>

          <div className="form-field-group">
            <div className="form-field">
              <label className="form-field__label">用户名</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className={`form-field__input ${
                    errors.username ? 'form-field__input--error' : ''
                  }`}
                  disabled={loading}
                />
              ) : (
                <div className="form-field__display">{formData.username}</div>
              )}
              {errors.username && <span className="form-field__error">{errors.username}</span>}
            </div>

            <div className="form-field">
              <label className="form-field__label">邮箱地址</label>
              {isEditing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`form-field__input ${errors.email ? 'form-field__input--error' : ''}`}
                  disabled={loading}
                />
              ) : (
                <div className="form-field__display">{formData.email}</div>
              )}
              {errors.email && <span className="form-field__error">{errors.email}</span>}
            </div>
          </div>

          <div className="form-field-group">
            <div className="form-field">
              <label className="form-field__label">名字</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  className="form-field__input"
                  disabled={loading}
                />
              ) : (
                <div className="form-field__display">{formData.firstName || '未设置'}</div>
              )}
            </div>

            <div className="form-field">
              <label className="form-field__label">姓氏</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  className="form-field__input"
                  disabled={loading}
                />
              ) : (
                <div className="form-field__display">{formData.lastName || '未设置'}</div>
              )}
            </div>
          </div>

          <div className="form-field">
            <label className="form-field__label">手机号码</label>
            {isEditing ? (
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className={`form-field__input ${errors.phone ? 'form-field__input--error' : ''}`}
                disabled={loading}
              />
            ) : (
              <div className="form-field__display">{formData.phone || '未设置'}</div>
            )}
            {errors.phone && <span className="form-field__error">{errors.phone}</span>}
          </div>
        </section>

        {/* 地址信息 */}
        <section className="user-profile__section">
          <h3 className="user-profile__section-title">地址信息</h3>

          <div className="form-field">
            <label className="form-field__label">街道地址</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.address.street}
                onChange={(e) => handleInputChange('address.street', e.target.value)}
                className="form-field__input"
                disabled={loading}
              />
            ) : (
              <div className="form-field__display">{formData.address.street || '未设置'}</div>
            )}
          </div>

          <div className="form-field-group">
            <div className="form-field">
              <label className="form-field__label">城市</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.address.city}
                  onChange={(e) => handleInputChange('address.city', e.target.value)}
                  className="form-field__input"
                  disabled={loading}
                />
              ) : (
                <div className="form-field__display">{formData.address.city || '未设置'}</div>
              )}
            </div>

            <div className="form-field">
              <label className="form-field__label">省份</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.address.province}
                  onChange={(e) => handleInputChange('address.province', e.target.value)}
                  className="form-field__input"
                  disabled={loading}
                />
              ) : (
                <div className="form-field__display">{formData.address.province || '未设置'}</div>
              )}
            </div>
          </div>

          <div className="form-field-group">
            <div className="form-field">
              <label className="form-field__label">邮政编码</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.address.postalCode}
                  onChange={(e) => handleInputChange('address.postalCode', e.target.value)}
                  className={`form-field__input ${
                    errors.postalCode ? 'form-field__input--error' : ''
                  }`}
                  disabled={loading}
                />
              ) : (
                <div className="form-field__display">{formData.address.postalCode || '未设置'}</div>
              )}
              {errors.postalCode && <span className="form-field__error">{errors.postalCode}</span>}
            </div>

            <div className="form-field">
              <label className="form-field__label">国家</label>
              {isEditing ? (
                <select
                  value={formData.address.country}
                  onChange={(e) => handleInputChange('address.country', e.target.value)}
                  className="form-field__input"
                  disabled={loading}
                >
                  <option value="中国">中国</option>
                  <option value="美国">美国</option>
                  <option value="日本">日本</option>
                  <option value="韩国">韩国</option>
                  <option value="其他">其他</option>
                </select>
              ) : (
                <div className="form-field__display">{formData.address.country}</div>
              )}
            </div>
          </div>
        </section>

        {/* 偏好设置 */}
        <section className="user-profile__section">
          <h3 className="user-profile__section-title">偏好设置</h3>

          <div className="form-field-group">
            <div className="form-field">
              <label className="form-field__label">语言</label>
              {isEditing ? (
                <select
                  value={formData.preferences.language}
                  onChange={(e) => handleInputChange('preferences.language', e.target.value)}
                  className="form-field__input"
                  disabled={loading}
                >
                  <option value="zh-CN">简体中文</option>
                  <option value="zh-TW">繁体中文</option>
                  <option value="en-US">English</option>
                  <option value="ja-JP">日本語</option>
                </select>
              ) : (
                <div className="form-field__display">
                  {formData.preferences.language === 'zh-CN'
                    ? '简体中文'
                    : formData.preferences.language === 'zh-TW'
                    ? '繁体中文'
                    : formData.preferences.language === 'en-US'
                    ? 'English'
                    : formData.preferences.language === 'ja-JP'
                    ? '日本語'
                    : formData.preferences.language}
                </div>
              )}
            </div>

            <div className="form-field">
              <label className="form-field__label">货币</label>
              {isEditing ? (
                <select
                  value={formData.preferences.currency}
                  onChange={(e) => handleInputChange('preferences.currency', e.target.value)}
                  className="form-field__input"
                  disabled={loading}
                >
                  <option value="CNY">人民币 (CNY)</option>
                  <option value="USD">美元 (USD)</option>
                  <option value="EUR">欧元 (EUR)</option>
                  <option value="JPY">日元 (JPY)</option>
                </select>
              ) : (
                <div className="form-field__display">
                  {formData.preferences.currency === 'CNY'
                    ? '人民币 (CNY)'
                    : formData.preferences.currency === 'USD'
                    ? '美元 (USD)'
                    : formData.preferences.currency === 'EUR'
                    ? '欧元 (EUR)'
                    : formData.preferences.currency === 'JPY'
                    ? '日元 (JPY)'
                    : formData.preferences.currency}
                </div>
              )}
            </div>
          </div>

          {/* 通知设置 */}
          <div className="form-field">
            <label className="form-field__label">通知设置</label>
            <div className="form-field__checkbox-group">
              <label className="form-field__checkbox">
                <input
                  type="checkbox"
                  checked={formData.preferences.notifications.email}
                  onChange={(e) =>
                    handleInputChange('preferences.notifications.email', e.target.checked)
                  }
                  disabled={loading || !isEditing}
                />
                <span className="form-field__checkbox-text">邮件通知</span>
              </label>

              <label className="form-field__checkbox">
                <input
                  type="checkbox"
                  checked={formData.preferences.notifications.sms}
                  onChange={(e) =>
                    handleInputChange('preferences.notifications.sms', e.target.checked)
                  }
                  disabled={loading || !isEditing}
                />
                <span className="form-field__checkbox-text">短信通知</span>
              </label>

              <label className="form-field__checkbox">
                <input
                  type="checkbox"
                  checked={formData.preferences.notifications.push}
                  onChange={(e) =>
                    handleInputChange('preferences.notifications.push', e.target.checked)
                  }
                  disabled={loading || !isEditing}
                />
                <span className="form-field__checkbox-text">推送通知</span>
              </label>
            </div>
          </div>
        </section>

        {/* 全局错误信息 */}
        {error && <div className="user-profile__error">{error}</div>}
      </div>
    </div>
  )
}
