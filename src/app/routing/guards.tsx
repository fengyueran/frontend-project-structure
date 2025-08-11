import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { selectIsAuthenticated, selectAuthLoading } from '@/entities/user'

// 认证守卫接口
interface AuthGuardProps {
  children: ReactNode
  fallback?: string
}

// 认证守卫组件
export const AuthGuard = ({ children, fallback = '/login' }: AuthGuardProps) => {
  const location = useLocation()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const loading = useSelector(selectAuthLoading)

  // 如果正在加载认证状态，显示加载状态
  if (loading) {
    return <div>Loading...</div>
  }

  if (!isAuthenticated) {
    return <Navigate to={fallback} state={{ from: location }} replace />
  }

  return <>{children}</>
}

// 角色守卫接口
interface RoleGuardProps {
  children: ReactNode
  requiredRoles: string[]
  fallback?: string
}

// 角色守卫组件
export const RoleGuard = ({
  children,
  requiredRoles,
  fallback = '/unauthorized',
}: RoleGuardProps) => {
  // 这里应该从用户状态中获取用户角色
  // 暂时使用localStorage作为示例
  const userRoles = JSON.parse(localStorage.getItem('userRoles') || '[]')

  const hasRequiredRole = requiredRoles.some((role) => userRoles.includes(role))

  if (!hasRequiredRole) {
    return <Navigate to={fallback} replace />
  }

  return <>{children}</>
}

// 游客守卫（已登录用户不能访问）
interface GuestGuardProps {
  children: ReactNode
  fallback?: string
}

export const GuestGuard = ({ children, fallback = '/' }: GuestGuardProps) => {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const loading = useSelector(selectAuthLoading)

  // 如果正在加载认证状态，显示加载状态
  if (loading) {
    return <div>Loading...</div>
  }

  if (isAuthenticated) {
    return <Navigate to={fallback} replace />
  }

  return <>{children}</>
}
