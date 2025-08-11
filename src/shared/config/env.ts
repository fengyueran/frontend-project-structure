// 环境配置类型
interface EnvironmentConfig {
  NODE_ENV: 'development' | 'staging' | 'production';
  API_BASE_URL: string;
  API_TIMEOUT: number;
  ENABLE_DEVTOOLS: boolean;
  ENABLE_LOGGING: boolean;
  SENTRY_DSN?: string;
  GOOGLE_ANALYTICS_ID?: string;
  STRIPE_PUBLIC_KEY?: string;
  WEBSOCKET_URL?: string;
}

// 默认配置
const defaultConfig: EnvironmentConfig = {
  NODE_ENV: 'development',
  API_BASE_URL: 'http://localhost:3000',
  API_TIMEOUT: 10000,
  ENABLE_DEVTOOLS: true,
  ENABLE_LOGGING: true,
};

// 开发环境配置
const developmentConfig: EnvironmentConfig = {
  ...defaultConfig,
  NODE_ENV: 'development',
  API_BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  ENABLE_DEVTOOLS: true,
  ENABLE_LOGGING: true,
  WEBSOCKET_URL: import.meta.env.VITE_WS_URL || 'ws://localhost:3001',
};

// 测试环境配置
const stagingConfig: EnvironmentConfig = {
  ...defaultConfig,
  NODE_ENV: 'staging',
  API_BASE_URL: import.meta.env.VITE_API_URL || 'https://api-staging.example.com',
  API_TIMEOUT: 15000,
  ENABLE_DEVTOOLS: true,
  ENABLE_LOGGING: true,
  SENTRY_DSN: import.meta.env.VITE_SENTRY_DSN,
  WEBSOCKET_URL: import.meta.env.VITE_WS_URL || 'wss://ws-staging.example.com',
};

// 生产环境配置
const productionConfig: EnvironmentConfig = {
  ...defaultConfig,
  NODE_ENV: 'production',
  API_BASE_URL: import.meta.env.VITE_API_URL || 'https://api.example.com',
  API_TIMEOUT: 20000,
  ENABLE_DEVTOOLS: false,
  ENABLE_LOGGING: false,
  SENTRY_DSN: import.meta.env.VITE_SENTRY_DSN,
  GOOGLE_ANALYTICS_ID: import.meta.env.VITE_GA_ID,
  STRIPE_PUBLIC_KEY: import.meta.env.VITE_STRIPE_PUBLIC_KEY,
  WEBSOCKET_URL: import.meta.env.VITE_WS_URL || 'wss://ws.example.com',
};

// 根据环境获取配置
function getEnvironmentConfig(): EnvironmentConfig {
  const env = import.meta.env.MODE as EnvironmentConfig['NODE_ENV'];
  
  switch (env) {
    case 'development':
      return developmentConfig;
    case 'staging':
      return stagingConfig;
    case 'production':
      return productionConfig;
    default:
      console.warn(`Unknown environment: ${env}, using development config`);
      return developmentConfig;
  }
}

// 导出当前环境配置
export const envConfig = getEnvironmentConfig();

// 导出环境检查工具
export const env = {
  isDevelopment: envConfig.NODE_ENV === 'development',
  isStaging: envConfig.NODE_ENV === 'staging',
  isProduction: envConfig.NODE_ENV === 'production',
  isClient: typeof window !== 'undefined',
  isServer: typeof window === 'undefined',
} as const;

// 导出配置验证函数
export function validateEnvironmentConfig(): boolean {
  const requiredVars = ['API_BASE_URL'];
  const missingVars = requiredVars.filter(varName => {
    const value = envConfig[varName as keyof EnvironmentConfig];
    return !value || value === '';
  });
  
  if (missingVars.length > 0) {
    console.error('Missing required environment variables:', missingVars);
    return false;
  }
  
  return true;
}

// 导出类型
export type { EnvironmentConfig };