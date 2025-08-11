import { useEffect, useRef } from 'react'

export function useMounted() {
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])
  return mounted
}

// Redux typed hooks 应该在使用的地方直接创建
