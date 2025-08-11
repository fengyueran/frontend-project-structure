// 订单相关API端点配置
export const ORDER_API_ENDPOINTS = {
  BASE: '/orders',
  CREATE: '/orders',
  CANCEL: '/orders/:id/cancel',
  TRACK: '/orders/:id/track',
  HISTORY: '/orders/history',
  // 用户订单相关
  USER_ORDERS: '/users/orders',
} as const;

// 导出类型
export type OrderApiEndpoints = typeof ORDER_API_ENDPOINTS;