// 共享API基础配置
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
  },
} as const

// HTTP状态码常量
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const

// 请求头配置
export const REQUEST_HEADERS = {
  CONTENT_TYPE: 'Content-Type',
  AUTHORIZATION: 'Authorization',
  ACCEPT: 'Accept',
} as const

// 分页参数接口
export interface PaginationParams {
  page?: number
  limit?: number
  pageSize?: number
  offset?: number
}

// 分页响应接口
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

// 通用API响应接口
export interface ApiResponse<T = unknown> {
  success: boolean
  data: T
  message?: string
  code?: number
}

// API错误响应接口
export interface ApiError {
  success: false
  message: string
  code: number
  details?: Record<string, unknown>
}

// 导出类型
export type ApiConfig = typeof API_CONFIG
export type HttpStatus = typeof HTTP_STATUS
export type RequestHeaders = typeof REQUEST_HEADERS

function buildUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  const base = API_CONFIG.BASE_URL.replace(/\/$/, '')
  const p = path.replace(/^\//, '')
  return `${base}/${p}`
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  let timer: number | undefined
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('Request timeout')), timeoutMs) as unknown as number
  })
  try {
    return await Promise.race([promise, timeoutPromise])
  } finally {
    if (timer) clearTimeout(timer)
  }
}

export async function apiGet<T>(path: string): Promise<T> {
  const url = buildUrl(path)
  const controller = new AbortController()
  const fetchPromise = fetch(url, {
    method: 'GET',
    headers: API_CONFIG.DEFAULT_HEADERS,
    signal: controller.signal,
  })
  const res = await withTimeout(fetchPromise, API_CONFIG.TIMEOUT)
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json() as unknown as T
}
