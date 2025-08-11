// 用户相关API端点配置
export const USER_API_ENDPOINTS = {
  // 认证相关
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    VERIFY_EMAIL: '/auth/verify-email',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    CHANGE_PASSWORD: '/user/change-password',
  },
  
  // 用户信息相关
  PROFILE: {
    BASE: '/users',
    GET: '/users/profile',
    UPDATE: '/users/profile',
    AVATAR: '/users/avatar',
    PREFERENCES: '/users/preferences',
    ADDRESSES: '/users/addresses',
  },
} as const;

// 导出类型
export type UserApiEndpoints = typeof USER_API_ENDPOINTS;