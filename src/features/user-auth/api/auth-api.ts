import type { AuthUser as User } from '@/entities/user'
import { USER_API_ENDPOINTS } from '@/entities/user'

// API响应类型定义
export interface AuthResponse {
  user: User
  token: string
  refreshToken: string
  expiresIn: number
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  username: string
  email: string
  password: string
  firstName?: string
  lastName?: string
  phone?: string
}

export interface RefreshTokenRequest {
  refreshToken: string
}

export interface UpdateProfileRequest {
  username?: string
  email?: string
  firstName?: string
  lastName?: string
  phone?: string
  avatar?: string
  address?: {
    street: string
    city: string
    province: string
    postalCode: string
    country: string
  }[]
  preferences?: {
    language: string
    currency: string
    notifications: {
      email: boolean
      sms: boolean
      push: boolean
    }
  }
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export interface ResetPasswordRequest {
  email: string
}

export interface ConfirmResetPasswordRequest {
  token: string
  newPassword: string
}

// API基础配置
const API_BASE_URL = (import.meta.env?.VITE_API_BASE_URL as string) || '/api'
const AUTH_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}${USER_API_ENDPOINTS.AUTH.LOGIN}`,
  REGISTER: `${API_BASE_URL}${USER_API_ENDPOINTS.AUTH.REGISTER}`,
  REFRESH_TOKEN: `${API_BASE_URL}${USER_API_ENDPOINTS.AUTH.REFRESH}`,
  LOGOUT: `${API_BASE_URL}${USER_API_ENDPOINTS.AUTH.LOGOUT}`,
  PROFILE: `${API_BASE_URL}${USER_API_ENDPOINTS.PROFILE.GET}`,
  CHANGE_PASSWORD: `${API_BASE_URL}${USER_API_ENDPOINTS.AUTH.CHANGE_PASSWORD}`,
  RESET_PASSWORD: `${API_BASE_URL}${USER_API_ENDPOINTS.AUTH.RESET_PASSWORD}`,
  CONFIRM_RESET_PASSWORD: `${API_BASE_URL}${USER_API_ENDPOINTS.AUTH.RESET_PASSWORD}`, // 复用reset password
  VERIFY_EMAIL: `${API_BASE_URL}${USER_API_ENDPOINTS.AUTH.VERIFY_EMAIL}`,
} as const

// HTTP请求工具函数
class ApiClient {
  private static instance: ApiClient
  private token: string | null = null

  private constructor() {
    // 从localStorage获取token
    this.token = localStorage.getItem('auth_token')
  }

  public static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient()
    }
    return ApiClient.instance
  }

  public setToken(token: string | null): void {
    this.token = token
    if (token) {
      localStorage.setItem('auth_token', token)
    } else {
      localStorage.removeItem('auth_token')
    }
  }

  public getToken(): string | null {
    return this.token
  }

  private async request<T>(url: string, options: RequestInit = {}): Promise<T> {
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    // 添加认证头
    if (this.token && !url.includes('/auth/login') && !url.includes('/auth/register')) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${this.token}`,
      }
    }

    try {
      const response = await fetch(url, config)

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: '请求失败' }))
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`)
      }

      // 处理空响应
      const contentType = response.headers.get('content-type')
      if (contentType && contentType.includes('application/json')) {
        return await response.json()
      } else {
        return {} as T
      }
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error('网络请求失败')
    }
  }

  public async get<T>(url: string): Promise<T> {
    return this.request<T>(url, { method: 'GET' })
  }

  public async post<T>(url: string, data?: unknown): Promise<T> {
    return this.request<T>(url, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  public async put<T>(url: string, data?: unknown): Promise<T> {
    return this.request<T>(url, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  public async delete<T>(url: string): Promise<T> {
    return this.request<T>(url, { method: 'DELETE' })
  }
}

// 获取API客户端实例
const apiClient = ApiClient.getInstance()

// 用户认证API服务
export class AuthApiService {
  /**
   * 用户登录 - 模拟实现
   */
  static async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      // 模拟网络延迟
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // 模拟用户数据
      const mockUsers = [
        {
          email: 'admin@example.com',
          password: '123456',
          user: { id: '1', username: 'admin', email: 'admin@example.com' },
        },
        {
          email: 'user@example.com',
          password: '123456',
          user: { id: '2', username: 'user', email: 'user@example.com' },
        },
        {
          email: 'test@test.com',
          password: 'test123',
          user: { id: '3', username: 'test', email: 'test@test.com' },
        },
      ]

      const mockUser = mockUsers.find(
        (u) => u.email === credentials.email && u.password === credentials.password,
      )

      if (!mockUser) {
        throw new Error('邮箱或密码错误')
      }

      // 模拟成功响应
      const response: AuthResponse = {
        user: mockUser.user as User,
        token: 'mock-jwt-token-' + Date.now(),
        refreshToken: 'mock-refresh-token-' + Date.now(),
        expiresIn: 3600,
      }

      // 保存token
      apiClient.setToken(response.token)

      return response
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : '登录失败')
    }
  }

  /**
   * 用户注册
   */
  static async register(userData: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>(AUTH_ENDPOINTS.REGISTER, userData)

      // 保存token
      apiClient.setToken(response.token)

      return response
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : '注册失败')
    }
  }

  /**
   * 刷新访问令牌
   */
  static async refreshToken(refreshToken: string): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>(AUTH_ENDPOINTS.REFRESH_TOKEN, {
        refreshToken,
      })

      // 更新token
      apiClient.setToken(response.token)

      return response
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Token刷新失败')
    }
  }

  /**
   * 用户登出
   */
  static async logout(): Promise<void> {
    try {
      await apiClient.post(AUTH_ENDPOINTS.LOGOUT)
    } catch (error) {
      // 即使API调用失败，也要清除本地token
      console.warn('登出API调用失败:', error)
    } finally {
      // 清除本地token
      apiClient.setToken(null)
    }
  }

  /**
   * 获取用户资料
   */
  static async getProfile(): Promise<User> {
    try {
      return await apiClient.get<User>(AUTH_ENDPOINTS.PROFILE)
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : '获取用户资料失败')
    }
  }

  /**
   * 更新用户资料
   */
  static async updateProfile(profileData: UpdateProfileRequest): Promise<User> {
    try {
      return await apiClient.put<User>(AUTH_ENDPOINTS.PROFILE, profileData)
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : '更新用户资料失败')
    }
  }

  /**
   * 修改密码
   */
  static async changePassword(passwordData: ChangePasswordRequest): Promise<void> {
    try {
      await apiClient.put(AUTH_ENDPOINTS.CHANGE_PASSWORD, passwordData)
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : '修改密码失败')
    }
  }

  /**
   * 重置密码请求
   */
  static async resetPassword(email: string): Promise<void> {
    try {
      await apiClient.post(AUTH_ENDPOINTS.RESET_PASSWORD, { email })
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : '重置密码请求失败')
    }
  }

  /**
   * 确认重置密码
   */
  static async confirmResetPassword(token: string, newPassword: string): Promise<void> {
    try {
      await apiClient.post(AUTH_ENDPOINTS.CONFIRM_RESET_PASSWORD, {
        token,
        newPassword,
      })
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : '重置密码失败')
    }
  }

  /**
   * 验证邮箱
   */
  static async verifyEmail(token: string): Promise<void> {
    try {
      await apiClient.post(AUTH_ENDPOINTS.VERIFY_EMAIL, { token })
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : '邮箱验证失败')
    }
  }

  /**
   * 检查用户名是否可用
   */
  static async checkUsernameAvailability(username: string): Promise<boolean> {
    try {
      const response = await apiClient.get<{ available: boolean }>(
        `${API_BASE_URL}/auth/check-username?username=${encodeURIComponent(username)}`,
      )
      return response.available
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : '检查用户名失败')
    }
  }

  /**
   * 检查邮箱是否可用
   */
  static async checkEmailAvailability(email: string): Promise<boolean> {
    try {
      const response = await apiClient.get<{ available: boolean }>(
        `${API_BASE_URL}/auth/check-email?email=${encodeURIComponent(email)}`,
      )
      return response.available
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : '检查邮箱失败')
    }
  }
}

// 导出API客户端实例，供其他模块使用
export { apiClient }
