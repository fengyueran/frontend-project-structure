import React, { Suspense } from 'react'
import type { ReactNode } from 'react'
import { Provider } from 'react-redux'

import { store } from '../store'
import { ThemeProvider } from './theme'
import { RouterProvider } from './router-provider'

import '@/shared/i18n' // 直接导入 i18n 配置

interface AppProvidersProps {
  children: ReactNode
}

class ErrorBoundary extends React.Component<
  { children: ReactNode },
  { hasError: boolean; error?: unknown }
> {
  constructor(props: { children: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: unknown) {
    return { hasError: true, error }
  }

  componentDidCatch(error: unknown, errorInfo: unknown) {
    // 可以在此处上报错误，例如发送到监控平台
    console.error('App error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container" style={{ padding: 16 }}>
          <div>出现错误，请刷新重试。</div>
          <details style={{ marginTop: 8, fontSize: '12px', color: '#666' }}>
            <summary>错误详情</summary>
            <pre>{String(this.state.error)}</pre>
          </details>

          <button
            onClick={() => window.location.reload()}
            style={{ marginTop: 8, padding: '4px 8px' }}
          >
            重试
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export function AppProviders({ children }: AppProvidersProps) {
  const LoadingScreen = () => {
    return (
      <div
        className="container"
        style={{
          padding: 16,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '200px',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div>加载中...</div>
        </div>
      </div>
    )
  }

  return (
    <ErrorBoundary>
      <Provider store={store}>
        <ThemeProvider>
          <RouterProvider>
            <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
          </RouterProvider>
        </ThemeProvider>
      </Provider>
    </ErrorBoundary>
  )
}
