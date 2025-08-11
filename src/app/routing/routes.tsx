import type { RouteObject } from 'react-router-dom'

import { AuthGuard, GuestGuard } from './guards'
import {
  LazyHomePage as HomePage,
  LazyLoginPage as LoginPage,
  LazyRegisterPage as RegisterPage,
  LazyProductsPage as ProductsPage,
  LazyProductPage as ProductPage,
  LazyOrdersPage as OrdersPage,
  LazyNotFoundPage as NotFoundPage,
} from './lazy-imports'

import { ROUTES } from '@/shared/config'

// 路由配置
export const routes: RouteObject[] = [
  {
    path: ROUTES.HOME,
    element: <HomePage />,
  },
  {
    path: ROUTES.LOGIN,
    element: (
      <GuestGuard>
        <LoginPage />
      </GuestGuard>
    ),
  },
  {
    path: ROUTES.REGISTER,
    element: (
      <GuestGuard>
        <RegisterPage />
      </GuestGuard>
    ),
  },
  {
    path: ROUTES.PRODUCTS,
    element: <ProductsPage />,
  },
  {
    path: ROUTES.PRODUCT_DETAIL,
    element: <ProductPage />,
  },
  {
    path: ROUTES.ORDERS,
    element: (
      <AuthGuard fallback={ROUTES.LOGIN}>
        <OrdersPage />
      </AuthGuard>
    ),
  },
  {
    path: ROUTES.NOT_FOUND,
    element: <NotFoundPage />,
  },
]
