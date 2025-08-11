import ProductPlaceholder from '../assets/images/product-placeholder.svg'
import BrandBadge from '../assets/images/brand-badges/premium.svg'
import styles from './product-card.module.css'

interface Product {
  id: string
  name: string
  price: number
  image?: string
  isPremium?: boolean
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className={styles.productCard}>
      <div className={styles.imageContainer}>
        {/* 使用商品实体专用的占位图 */}
        <img
          src={product.image || ProductPlaceholder}
          alt={product.name}
          className={styles.productImage}
        />
        {/* 使用品牌徽章 */}
        {product.isPremium && (
          <img src={BrandBadge} alt="Premium Brand" className={styles.brandBadge} />
        )}
      </div>
      <div className={styles.content}>
        <h3 className={styles.productName}>{product.name}</h3>
        <p className={styles.productPrice}>¥{product.price}</p>
      </div>
    </div>
  )
}
