import type { AuthState } from './auth.slice'

import { createSelector } from '@reduxjs/toolkit'

// 本地RootState类型定义，避免跨层依赖
export interface RootState {
  userAuth: AuthState
  // 其他状态可以根据需要添加
}

// 基础选择器
const selectAuthState = (state: RootState): AuthState => state.userAuth

// 认证状态选择器
export const selectIsAuthenticated = createSelector(
  [selectAuthState],
  (auth) => auth.isAuthenticated,
)

export const selectAuthLoading = createSelector([selectAuthState], (auth) => auth.loading)

export const selectAuthError = createSelector([selectAuthState], (auth) => auth.error)

// 用户信息选择器
export const selectCurrentUser = createSelector([selectAuthState], (auth) => auth.user)

export const selectUserId = createSelector([selectCurrentUser], (user) => user?.id)

export const selectUsername = createSelector([selectCurrentUser], (user) => user?.username)

export const selectUserEmail = createSelector([selectCurrentUser], (user) => user?.email)

export const selectUserAvatar = createSelector([selectCurrentUser], (user) => user?.avatar)

export const selectUserFullName = createSelector([selectCurrentUser], (user) => {
  if (!user) return null
  const { firstName, lastName } = user
  if (firstName && lastName) {
    return `${firstName} ${lastName}`
  }
  return user.username
})

export const selectUserRoles = createSelector([selectCurrentUser], (user) => user?.roles || [])

export const selectUserPreferences = createSelector(
  [selectCurrentUser],
  (user) => user?.preferences,
)

export const selectUserAddresses = createSelector(
  [selectCurrentUser],
  (user) => user?.address || [],
)

// Token 选择器
export const selectAuthToken = createSelector([selectAuthState], (auth) => auth.token)

export const selectRefreshToken = createSelector([selectAuthState], (auth) => auth.refreshToken)

// 登录状态选择器
export const selectLoginAttempts = createSelector([selectAuthState], (auth) => auth.loginAttempts)

export const selectLastLoginTime = createSelector([selectAuthState], (auth) => auth.lastLoginTime)

// 复合选择器
export const selectIsAuthenticatedWithUser = createSelector(
  [selectIsAuthenticated, selectCurrentUser],
  (isAuthenticated, user) => isAuthenticated && user !== null,
)

export const selectCanRetryLogin = createSelector(
  [selectLoginAttempts],
  (attempts) => attempts < 5, // 最多允许5次登录尝试
)

export const selectHasRole = (role: string) =>
  createSelector([selectUserRoles], (roles) => roles.includes(role))

export const selectHasAnyRole = (targetRoles: string[]) =>
  createSelector([selectUserRoles], (roles) => targetRoles.some((role) => roles.includes(role)))

export const selectHasAllRoles = (targetRoles: string[]) =>
  createSelector([selectUserRoles], (roles) => targetRoles.every((role) => roles.includes(role)))

// 用户状态检查选择器
export const selectIsUserProfileComplete = createSelector([selectCurrentUser], (user) => {
  if (!user) return false
  return !!(user.firstName && user.lastName && user.email && user.phone)
})

export const selectUserNotificationSettings = createSelector(
  [selectUserPreferences],
  (preferences) =>
    preferences?.notifications || {
      email: true,
      sms: false,
      push: true,
    },
)

// 认证状态摘要选择器
export const selectAuthSummary = createSelector(
  [selectIsAuthenticated, selectCurrentUser, selectAuthLoading, selectAuthError],
  (isAuthenticated, user, loading, error) => ({
    isAuthenticated,
    user,
    loading,
    error,
    hasUser: user !== null,
  }),
)
