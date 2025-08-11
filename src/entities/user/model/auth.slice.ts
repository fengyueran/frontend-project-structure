import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// 用户认证实体接口
export interface AuthUser {
  id: string
  username: string
  email: string
  avatar?: string
  firstName?: string
  lastName?: string
  phone?: string
  roles: string[]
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

// 认证状态接口
export interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
  token: string | null
  refreshToken: string | null
  loginAttempts: number
  lastLoginTime: string | null
}

// 初始状态
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  token: null,
  refreshToken: null,
  loginAttempts: 0,
  lastLoginTime: null,
}

// 认证状态切片
const authSlice = createSlice({
  name: 'userAuth',
  initialState,
  reducers: {
    // 登录相关
    loginStart: (state) => {
      state.loading = true
      state.error = null
    },

    loginSuccess: (
      state,
      action: PayloadAction<{ user: AuthUser; token: string; refreshToken: string }>,
    ) => {
      const { user, token, refreshToken } = action.payload
      state.loading = false
      state.isAuthenticated = true
      state.user = user
      state.token = token
      state.refreshToken = refreshToken
      state.error = null
      state.loginAttempts = 0
      state.lastLoginTime = new Date().toISOString()
    },

    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false
      state.isAuthenticated = false
      state.user = null
      state.token = null
      state.refreshToken = null
      state.error = action.payload
      state.loginAttempts += 1
    },

    // 注册相关
    registerStart: (state) => {
      state.loading = true
      state.error = null
    },

    registerSuccess: (
      state,
      action: PayloadAction<{ user: AuthUser; token: string; refreshToken: string }>,
    ) => {
      const { user, token, refreshToken } = action.payload
      state.loading = false
      state.isAuthenticated = true
      state.user = user
      state.token = token
      state.refreshToken = refreshToken
      state.error = null
      state.lastLoginTime = new Date().toISOString()
    },

    registerFailure: (state, action: PayloadAction<string>) => {
      state.loading = false
      state.isAuthenticated = false
      state.user = null
      state.token = null
      state.refreshToken = null
      state.error = action.payload
    },

    // 登出
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.token = null
      state.refreshToken = null
      state.error = null
      state.loading = false
      state.loginAttempts = 0
      state.lastLoginTime = null
    },

    // 更新用户信息
    updateUserProfile: (state, action: PayloadAction<Partial<AuthUser>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
      }
    },

    // Token 刷新
    refreshTokenStart: (state) => {
      state.loading = true
    },

    refreshTokenSuccess: (
      state,
      action: PayloadAction<{ token: string; refreshToken: string }>,
    ) => {
      const { token, refreshToken } = action.payload
      state.loading = false
      state.token = token
      state.refreshToken = refreshToken
      state.error = null
    },

    refreshTokenFailure: (state, action: PayloadAction<string>) => {
      state.loading = false
      state.isAuthenticated = false
      state.user = null
      state.token = null
      state.refreshToken = null
      state.error = action.payload
    },

    // 清除错误
    clearError: (state) => {
      state.error = null
    },

    // 重置登录尝试次数
    resetLoginAttempts: (state) => {
      state.loginAttempts = 0
    },

    // 设置加载状态
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
  },
})

// 导出 actions
export const {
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
  setLoading,
} = authSlice.actions

// 导出 reducer
export const userAuthReducer = authSlice.reducer
