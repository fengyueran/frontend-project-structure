// 产品相关API端点配置
export const PRODUCT_API_ENDPOINTS = {
  BASE: '/products',
  SEARCH: '/products/search',
  CATEGORIES: '/products/categories',
  REVIEWS: '/products/:id/reviews',
  RELATED: '/products/:id/related',
  WISHLIST: '/products/wishlist',
} as const;

// 导出类型
export type ProductApiEndpoints = typeof PRODUCT_API_ENDPOINTS;