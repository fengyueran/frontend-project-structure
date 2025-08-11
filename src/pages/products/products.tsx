import styles from './products.module.css'

import { ProductSearchList } from '@/widgets/product-search-list'

export function ProductsPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>商品列表</h1>
        <p>发现您喜欢的商品</p>
      </div>

      <ProductSearchList />
    </div>
  )
}
