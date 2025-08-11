import React, { useState } from 'react'

// 移除同层依赖：不再直接从 shopping-cart 导入 addToCart
// import { addToCart } from '../../shopping-cart/model/shopping-cart.slice'
import styles from './product-card.module.css'

import type { Product } from '@/entities/product'
import { ProductBadge } from '@/entities/product'
// 不再在卡片内直接 dispatch，由上层传入回调
// import { useAppDispatch } from '@/shared/lib/hooks'

interface ProductCardProps {
  product: Product
  onProductClick?: (product: Product) => void
  // 新增：由上层协调添加到购物车，避免跨 feature 依赖
  onAddToCart?: (product: Product) => void
}

export function ProductCard({ product, onProductClick, onAddToCart }: ProductCardProps) {
  // const dispatch = useAppDispatch()
  const [imageStatus, setImageStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    // 将操作上移到调用方（widgets/pages），避免 features 同层互相依赖
    onAddToCart?.(product)
  }

  const handleProductClick = () => {
    onProductClick?.(product)
  }

  const discountPercentage = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0

  return (
    <div className={styles.productCard} onClick={handleProductClick}>
      <div
        className={`${styles.productImageContainer} ${!product.inStock ? styles.outOfStock : ''}`}
      >
        {product.inStock && (
          <>
            <img
              src={product.image}
              alt={product.name}
              className={`${styles.productImage} ${imageStatus === 'error' ? styles.hidden : ''}`}
              loading="lazy"
              onLoad={() => setImageStatus('loaded')}
              onError={() => setImageStatus('error')}
            />
            {imageStatus !== 'loaded' && (
              <div className={styles.imageFallback} aria-hidden>
                <span className={styles.imageFallbackIcon}>📷</span>
              </div>
            )}
          </>
        )}
        {!product.inStock && (
          <div className={styles.outOfStockOverlay}>
            <span>缺货</span>
          </div>
        )}
        {product.tags && product.tags.length > 0 && (
          <div className={styles.productTags}>
            {product.tags.slice(0, 2).map((tag, index) => (
              <span key={index} className={styles.productTag}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className={styles.productInfo}>
        <h3 className={styles.productName}>
          <ProductBadge
            product={{
              id: product.id,
              name: product.name,
              price: product.price,
              imageUrl: product.image,
            }}
          />
        </h3>

        <div className={styles.productRating}>
          <div className={styles.stars}>
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className={`${styles.star} ${i < Math.floor(product.rating) ? styles.filled : ''}`}
              >
                ★
              </span>
            ))}
          </div>
          <span className={styles.ratingText}>
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        <div className={styles.productPrice}>
          <span className={styles.currentPrice}>¥{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <>
              <span className={styles.originalPrice}>
                ¥{product.originalPrice.toLocaleString()}
              </span>
              <span className={styles.discount}>{discountPercentage}折</span>
            </>
          )}
        </div>

        <div className={styles.productMeta}>
          <span className={styles.productBrand}>{product.brand}</span>
          <span className={styles.productCategory}>{product.category}</span>
        </div>

        <button
          className={`${styles.addToCartBtn} ${!product.inStock ? styles['disabled'] : ''}`}
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          <span>{!product.inStock ? '缺货' : '加入购物车'}</span>
        </button>
      </div>
    </div>
  )
}
