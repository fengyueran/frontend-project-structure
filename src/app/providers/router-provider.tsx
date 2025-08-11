import { BrowserRouter } from 'react-router-dom';
import type { ReactNode } from 'react';

// 路由提供器接口
interface RouterProviderProps {
  children: ReactNode;
}

// 路由提供器组件
export const RouterProvider = ({ children }: RouterProviderProps) => {
  return (
    <BrowserRouter>
      {children}
    </BrowserRouter>
  );
};