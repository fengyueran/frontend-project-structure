import { useCallback } from 'react'

import {
  AuthApiService,
  type LoginRequest,
  type RegisterRequest,
  type UpdateProfileRequest,
  type AuthResponse,
} from '../../api'

import type { AuthUser } from '@/entities/user'
import { useAppDispatch, useAppSelector } from '@/entities/user'
import {
  loginStart,
  loginSuccess,
  loginFailure,
  registerStart,
  registerSuccess,
  registerFailure,
  logout,
  updateUserProfile,
  refreshTokenStart,
  refreshTokenSuccess,
  refreshTokenFailure,
  clearError,
  resetLoginAttempts,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
  selectCurrentUser,
  selectAuthToken,
  selectRefreshToken,
  selectLoginAttempts as selectLoginAttemptsSelector,
  selectLastLoginTime,
} from '@/entities/user'

// 类型适配函数：将 API 返回的 User 转换为 AuthUser
const adaptUserToAuthUser = (user: AuthResponse['user']): AuthUser => ({
  ...user,
  roles: [], // API 暂时不返回 roles，设置默认值
})

/**
 * 用户认证相关的自定义Hook
 * 提供登录、注册、登出等认证功能
 */
export const useAuth = () => {
  const dispatch = useAppDispatch()

  // 使用实体层选择器，避免直接访问全局 state 形状
  const user = useAppSelector(selectCurrentUser)
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const loading = useAppSelector(selectAuthLoading)
  const authError = useAppSelector(selectAuthError)
  const token = useAppSelector(selectAuthToken)
  const refreshTokenValue = useAppSelector(selectRefreshToken)
  const loginAttempts = useAppSelector(selectLoginAttemptsSelector)
  const lastLoginTime = useAppSelector(selectLastLoginTime)

  // 登录功能
  const login = useCallback(
    async (credentials: LoginRequest): Promise<void> => {
      try {
        dispatch(loginStart())
        const response = await AuthApiService.login(credentials)

        dispatch(
          loginSuccess({
            user: adaptUserToAuthUser(response.user),
            token: response.token,
            refreshToken: response.refreshToken,
          }),
        )
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : '登录失败'
        dispatch(loginFailure(errorMessage))
        throw error
      }
    },
    [dispatch],
  )

  // 注册功能
  const register = useCallback(
    async (userData: RegisterRequest): Promise<void> => {
      try {
        dispatch(registerStart())
        const response = await AuthApiService.register(userData)

        dispatch(
          registerSuccess({
            user: adaptUserToAuthUser(response.user),
            token: response.token,
            refreshToken: response.refreshToken,
          }),
        )
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : '注册失败'
        dispatch(registerFailure(errorMessage))
        throw error
      }
    },
    [dispatch],
  )

  // 登出功能
  const logoutUser = useCallback(async (): Promise<void> => {
    try {
      await AuthApiService.logout()
    } catch (error) {
      console.warn('登出API调用失败:', error)
    } finally {
      dispatch(logout())
    }
  }, [dispatch])

  // 刷新Token
  const refreshToken = useCallback(async (): Promise<void> => {
    if (!refreshTokenValue) {
      throw new Error('没有可用的刷新令牌')
    }

    try {
      dispatch(refreshTokenStart())
      const response = await AuthApiService.refreshToken(refreshTokenValue)

      dispatch(
        refreshTokenSuccess({
          token: response.token,
          refreshToken: response.refreshToken,
        }),
      )
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Token刷新失败'
      dispatch(refreshTokenFailure(errorMessage))
      throw error
    }
  }, [dispatch, refreshTokenValue])

  // 更新用户资料
  const updateProfile = useCallback(
    async (profileData: UpdateProfileRequest): Promise<void> => {
      try {
        const updatedUser = await AuthApiService.updateProfile(profileData)
        dispatch(updateUserProfile(updatedUser))
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : '更新用户资料失败'
        throw new Error(errorMessage)
      }
    },
    [dispatch],
  )

  // 清除错误
  const clearAuthError = useCallback(() => {
    dispatch(clearError())
  }, [dispatch])

  // 重置登录尝试次数
  const resetAttempts = useCallback(() => {
    dispatch(resetLoginAttempts())
  }, [dispatch])

  // 检查用户名可用性
  const checkUsernameAvailability = useCallback(async (username: string): Promise<boolean> => {
    try {
      return await AuthApiService.checkUsernameAvailability(username)
    } catch (error) {
      console.error('检查用户名可用性失败:', error)
      return false
    }
  }, [])

  // 检查邮箱可用性
  const checkEmailAvailability = useCallback(async (email: string): Promise<boolean> => {
    try {
      return await AuthApiService.checkEmailAvailability(email)
    } catch (error) {
      console.error('检查邮箱可用性失败:', error)
      return false
    }
  }, [])

  return {
    // 状态
    user,
    isAuthenticated,
    loading,
    error: authError,
    token,
    refreshToken: refreshTokenValue,
    loginAttempts,
    lastLoginTime,

    // 方法
    login,
    register,
    logout: logoutUser,
    refreshAuthToken: refreshToken,
    updateProfile,
    clearError: clearAuthError,
    resetLoginAttempts: resetAttempts,
    checkUsernameAvailability,
    checkEmailAvailability,
  }
}
