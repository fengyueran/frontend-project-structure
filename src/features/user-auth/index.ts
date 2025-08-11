/**
 * 用户认证模块导出
 * 提供完整的用户认证功能，包括UI组件、API服务、hooks、工具函数和常量
 */

// UI 组件
export { LoginForm } from './ui/login-form'
export { RegisterForm } from './ui/register-form'
export { UserProfile } from './ui/user-profile'

// API 服务
export { AuthApiService, apiClient } from './api/auth-api'
export type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  RefreshTokenRequest,
  UpdateProfileRequest,
  ChangePasswordRequest,
  ResetPasswordRequest,
  ConfirmResetPasswordRequest,
} from './api/auth-api'

// 自定义 Hooks
export { useAuth } from './lib/hooks/use-auth'
export { 
  useFormValidation, 
  validationRules 
} from './lib/hooks/use-form-validation'
export type {
  ValidationRule,
  FieldValidation,
  ValidationErrors,
  FormData
} from './lib/hooks/use-form-validation'
