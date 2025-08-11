import { Link } from 'react-router-dom'

import styles from './not-found.module.css'

import { ILLUSTRATIONS } from '@/shared/assets'

export function NotFoundPage() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* 使用全局空状态插画 */}
        <img src={ILLUSTRATIONS.EMPTY_STATE} alt="Page not found" className={styles.illustration} />
        <h1 className={styles.title}>404</h1>
        <p className={styles.message}>抱歉，您访问的页面不存在</p>
        <Link to="/" className={styles.btn + ' ' + styles.btnPrimary}>
          返回首页
        </Link>
      </div>
    </div>
  )
}
