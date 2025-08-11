import { useParams } from 'react-router-dom'

import styles from './product.module.css'

import { ProductDetail } from '@/features/product-detail'

export function ProductPage() {
  const { id } = useParams<{ id: string }>()

  if (!id) {
    return <div>商品不存在</div>
  }

  return (
    <div className={styles.productPage}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb}>
          <a href="/">首页</a>
          <span>/</span>
          <a href="/products">商品列表</a>
          <span>/</span>
          <span>商品详情</span>
        </nav>
        
        <ProductDetail productId={id} />
      </div>
    </div>
  )
}
