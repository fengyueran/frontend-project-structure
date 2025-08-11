// 路由路径常量配置（共享层）
export const ROUTES = {
  // 主要页面
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  
  // 产品相关
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/product/:id',
  PRODUCT_SEARCH: '/products/search',
  
  // 用户相关
  PROFILE: '/profile',
  ORDERS: '/orders',
  ORDER_DETAIL: '/orders/:id',
  
  // 管理相关
  ADMIN: '/admin',
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_ORDERS: '/admin/orders',
  ADMIN_USERS: '/admin/users',
  
  // 其他
  ABOUT: '/about',
  CONTACT: '/contact',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  NOT_FOUND: '*',
} as const;