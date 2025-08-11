import { useState, useCallback, useMemo } from 'react'

// 验证规则类型
export interface ValidationRule {
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  custom?: (value: string) => string | null
  message?: string
}

// 字段验证配置
export interface FieldValidation {
  [fieldName: string]: ValidationRule[]
}

// 验证错误类型
export interface ValidationErrors {
  [fieldName: string]: string
}

// 表单数据类型
export interface FormData {
  [fieldName: string]: string | boolean | number
}

/**
 * 表单验证自定义Hook
 * 提供表单字段验证、错误处理等功能
 */
export const useFormValidation = <T extends FormData>(
  initialData: T,
  validationRules: FieldValidation,
) => {
  const [formData, setFormData] = useState<T>(initialData)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  // 验证单个字段
  const validateField = useCallback(
    (fieldName: string, value: string | boolean | number): string | null => {
      const rules = validationRules[fieldName]
      if (!rules) return null

      const stringValue = String(value)

      for (const rule of rules) {
        // 必填验证
        if (rule.required && (!stringValue || stringValue.trim() === '')) {
          return rule.message || `${fieldName}是必填项`
        }

        // 如果字段为空且不是必填，跳过其他验证
        if (!stringValue || stringValue.trim() === '') {
          continue
        }

        // 最小长度验证
        if (rule.minLength && stringValue.length < rule.minLength) {
          return rule.message || `${fieldName}长度至少${rule.minLength}位`
        }

        // 最大长度验证
        if (rule.maxLength && stringValue.length > rule.maxLength) {
          return rule.message || `${fieldName}长度不能超过${rule.maxLength}位`
        }

        // 正则表达式验证
        if (rule.pattern && !rule.pattern.test(stringValue)) {
          return rule.message || `${fieldName}格式不正确`
        }

        // 自定义验证
        if (rule.custom) {
          const customError = rule.custom(stringValue)
          if (customError) {
            return customError
          }
        }
      }

      return null
    },
    [validationRules],
  )

  // 验证所有字段
  const validateForm = useCallback((): boolean => {
    const newErrors: ValidationErrors = {}
    let isValid = true

    Object.keys(formData).forEach((fieldName) => {
      const error = validateField(fieldName, formData[fieldName])
      if (error) {
        newErrors[fieldName] = error
        isValid = false
      }
    })

    setErrors(newErrors)
    return isValid
  }, [formData, validateField])

  // 更新字段值
  const updateField = useCallback(
    (fieldName: keyof T, value: string | boolean | number) => {
      setFormData((prev) => ({
        ...prev,
        [fieldName]: value,
      }))

      // 如果字段已经被触摸过，立即验证
      if (touched[fieldName as string]) {
        const error = validateField(fieldName as string, value)
        setErrors((prev) => {
          const newErrors = { ...prev }
          if (error) {
            newErrors[fieldName as string] = error
          } else {
            delete newErrors[fieldName as string]
          }
          return newErrors
        })
      }
    },
    [touched, validateField],
  )

  // 标记字段为已触摸
  const touchField = useCallback(
    (fieldName: keyof T) => {
      setTouched((prev) => ({
        ...prev,
        [fieldName]: true,
      }))

      // 触摸时验证字段
      const error = validateField(fieldName as string, formData[fieldName])
      if (error) {
        setErrors((prev) => ({
          ...prev,
          [fieldName]: error,
        }))
      }
    },
    [formData, validateField],
  )

  // 清除字段错误
  const clearFieldError = useCallback((fieldName: keyof T) => {
    setErrors((prev) => {
      const newErrors = { ...prev }
      delete newErrors[fieldName as string]
      return newErrors
    })
  }, [])

  // 清除所有错误
  const clearAllErrors = useCallback(() => {
    setErrors({})
  }, [])

  // 重置表单
  const resetForm = useCallback(() => {
    setFormData(initialData)
    setErrors({})
    setTouched({})
  }, [initialData])

  // 设置表单数据
  const setFormValues = useCallback((newData: Partial<T>) => {
    setFormData((prev) => ({
      ...prev,
      ...newData,
    }))
  }, [])

  // 获取字段错误
  const getFieldError = useCallback(
    (fieldName: keyof T): string | undefined => {
      return errors[fieldName as string]
    },
    [errors],
  )

  // 检查字段是否有错误
  const hasFieldError = useCallback(
    (fieldName: keyof T): boolean => {
      return Boolean(errors[fieldName as string])
    },
    [errors],
  )

  // 检查字段是否被触摸过
  const isFieldTouched = useCallback(
    (fieldName: keyof T): boolean => {
      return Boolean(touched[fieldName as string])
    },
    [touched],
  )

  // 计算派生状态
  const isValid = useMemo(() => {
    return Object.keys(errors).length === 0
  }, [errors])

  const hasErrors = useMemo(() => {
    return Object.keys(errors).length > 0
  }, [errors])

  const isDirty = useMemo(() => {
    return JSON.stringify(formData) !== JSON.stringify(initialData)
  }, [formData, initialData])

  const touchedFields = useMemo(() => {
    return Object.keys(touched).filter((key) => touched[key])
  }, [touched])

  return {
    // 状态
    formData,
    errors,
    touched,
    isValid,
    hasErrors,
    isDirty,
    touchedFields,

    // 方法
    updateField,
    touchField,
    validateField,
    validateForm,
    clearFieldError,
    clearAllErrors,
    resetForm,
    setFormValues,
    getFieldError,
    hasFieldError,
    isFieldTouched,
  }
}

// 常用验证规则
export const validationRules = {
  required: (message?: string): ValidationRule => ({
    required: true,
    message,
  }),

  minLength: (length: number, message?: string): ValidationRule => ({
    minLength: length,
    message,
  }),

  maxLength: (length: number, message?: string): ValidationRule => ({
    maxLength: length,
    message,
  }),

  email: (message?: string): ValidationRule => ({
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: message || '请输入有效的邮箱地址',
  }),

  phone: (message?: string): ValidationRule => ({
    pattern: /^1[3-9]\d{9}$/,
    message: message || '请输入有效的手机号码',
  }),

  username: (message?: string): ValidationRule => ({
    pattern: /^[a-zA-Z0-9_]+$/,
    message: message || '用户名只能包含字母、数字和下划线',
  }),

  password: (message?: string): ValidationRule => ({
    pattern: /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    message: message || '密码必须包含大小写字母和数字',
  }),

  postalCode: (message?: string): ValidationRule => ({
    pattern: /^\d{6}$/,
    message: message || '请输入有效的邮政编码',
  }),

  custom: (validator: (value: string) => string | null): ValidationRule => ({
    custom: validator,
  }),
}
