// 共享应用基础配置
export const APP_CONFIG = {
  APP_NAME: 'Frontend Project',
  ENVIRONMENT: (import.meta.env.MODE as 'development' | 'staging' | 'production') ?? 'development',
} as const;

export type AppConfig = typeof APP_CONFIG;