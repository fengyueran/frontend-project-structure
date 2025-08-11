// 导出类型
export type { UserEntity } from './model/types'

// 导出 mock 数据和工具函数
export { 
  mockUsers, 
  getUsers, 
  getUserById, 
  searchUsersByName 
} from './model/mock-data'

// 导出认证相关类型和状态
export type { AuthUser, AuthState } from './model/auth.slice'
export {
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
  userAuthReducer,
} from './model/auth.slice'

// 导出选择器
export {
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
  selectCurrentUser,
  selectUserId,
  selectUsername,
  selectUserEmail,
  selectUserAvatar,
  selectUserFullName,
  selectUserRoles,
  selectUserPreferences,
  selectUserAddresses,
  selectAuthToken,
  selectRefreshToken,
  selectLoginAttempts,
  selectLastLoginTime,
  selectIsAuthenticatedWithUser,
  selectCanRetryLogin,
  selectHasRole,
  selectHasAnyRole,
  selectHasAllRoles,
  selectIsUserProfileComplete,
  selectUserNotificationSettings,
  selectAuthSummary,
} from './model/selectors'
export type { RootState } from './model/selectors'

// 导出UI组件
export { UserBadge } from './ui/user-badge'

// 导出API函数
export { fetchUser } from './api/api'
export { USER_API_ENDPOINTS } from './api/endpoints'
export type { UserApiEndpoints } from './api/endpoints'

// 导出 hooks
export { useAppDispatch, useAppSelector } from './lib/redux-hooks'
