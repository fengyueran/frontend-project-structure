import type { Middleware } from '@reduxjs/toolkit';

// 自定义中间件：API错误处理
const apiErrorMiddleware: Middleware = () => (next) => (action: unknown) => {
  // 处理API错误的中间件逻辑
  const actionObj = action as { type?: string; payload?: unknown };
  if (actionObj.type && actionObj.type.endsWith('/rejected')) {
    console.error('API Error:', actionObj.payload);
    // 这里可以添加全局错误处理逻辑
    // 比如显示错误提示、重定向到错误页面等
  }
  
  return next(action);
};

// 自定义中间件：性能监控
const performanceMiddleware: Middleware = () => (next) => (action: unknown) => {
  const start = performance.now();
  const result = next(action);
  const end = performance.now();
  
  if (import.meta.env.DEV) {
    const actionObj = action as { type?: string };
    console.log(`Action ${actionObj.type} took ${end - start} milliseconds`);
  }
  
  return result;
};

// 导出中间件数组
export const middlewares = [
  apiErrorMiddleware,
  performanceMiddleware,
];

// 注意：如果需要使用redux-logger等第三方中间件，
// 需要先安装相应的依赖包：npm install redux-logger @types/redux-logger