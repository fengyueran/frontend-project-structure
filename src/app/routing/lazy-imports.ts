// 懒加载导入配置
// 统一管理所有页面的懒加载导入

import { lazy } from 'react'

// 页面懒加载导入
export const LazyHomePage = lazy(() =>
  import('../../pages/home').then((module) => ({ default: module.HomePage })),
)
export const LazyLoginPage = lazy(() =>
  import('../../pages/login').then((module) => ({ default: module.LoginPage })),
)
export const LazyRegisterPage = lazy(() =>
  import('../../pages/register').then((module) => ({ default: module.RegisterPage })),
)
export const LazyProductsPage = lazy(() =>
  import('../../pages/products').then((module) => ({ default: module.ProductsPage })),
)
export const LazyProductPage = lazy(() =>
  import('../../pages/product').then((module) => ({ default: module.ProductPage })),
)
export const LazyOrdersPage = lazy(() =>
  import('../../pages/orders').then((module) => ({ default: module.OrdersPage })),
)
export const LazyNotFoundPage = lazy(() =>
  import('../../pages/not-found').then((module) => ({ default: module.NotFoundPage })),
)
