import { useState, useEffect } from 'react'

import styles from './product-detail.module.css'

import { createOrder } from '@/entities/order'
import { fetchProductById, type Product, ProductBadge } from '@/entities/product'

interface ProductDetailProps {
  productId: string
}

export function ProductDetail({ productId }: ProductDetailProps) {
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedColor, setSelectedColor] = useState<string>('')
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [quantity, setQuantity] = useState<number>(1)
  const [loading, setLoading] = useState<boolean>(true)

  // 获取商品数据
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        const productData = await fetchProductById(productId)
        if (productData) {
          setProduct(productData)
          // 设置默认选项
          setSelectedColor('黑色')
          setSelectedSize('M')
        }
      } catch (error) {
        console.error('获取商品信息失败:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [productId])

  // 立即购买处理函数
  const handleBuyNow = async () => {
    if (!product) return

    try {
      const orderData = {
        total: product.price * quantity,
        items: quantity,
        status: 'pending' as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      const newOrder = await createOrder(orderData)
      alert(`购买成功！\n订单号: ${newOrder.id}\n总金额: ¥${newOrder.total.toLocaleString()}`)
    } catch (error) {
      console.error('购买失败:', error)
      alert('购买失败，请重试')
    }
  }

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta))
  }

  if (loading) {
    return <div className={styles.loading}>加载中...</div>
  }

  if (!product) {
    return <div className={styles.error}>商品不存在</div>
  }

  return (
    <main className={styles.productMain}>
      <div className={styles.productGallery}>
        <div className={styles.mainImage}>
          <img src={product.image} alt="商品主图" />
        </div>
        <div className={styles.thumbnailList}>
          <img
            src={product.image}
            alt="缩略图1"
            className={`${styles.thumbnail} ${styles.active}`}
          />
          <img src={product.image} alt="缩略图2" className={styles.thumbnail} />
          <img src={product.image} alt="缩略图3" className={styles.thumbnail} />
          <img src={product.image} alt="缩略图4" className={styles.thumbnail} />
        </div>
      </div>

      <div className={styles.productInfo}>
        <div className={styles.productTitle}>
          <ProductBadge product={product} />
        </div>
        <div className={styles.productRating}>
          <div className={styles.stars}>★★★★☆</div>
          <span className={styles.ratingText}>(4.5分 · 128条评价)</span>
        </div>

        <div className={styles.productPrice}>
          <span className={styles.currentPrice}>¥{product.price?.toFixed(2)}</span>
          <span className={styles.originalPrice}>¥399.00</span>
          <span className={styles.discount}>7.5折</span>
        </div>

        <div className={styles.productSpecs}>
          <h3>商品规格</h3>
          <div className={styles.specGroup}>
            <label>颜色:</label>
            <div className={styles.specOptions}>
              <button
                className={`${styles.specOption} ${selectedColor === '黑色' ? styles.active : ''}`}
                onClick={() => setSelectedColor('黑色')}
              >
                黑色
              </button>
              <button
                className={`${styles.specOption} ${selectedColor === '白色' ? styles.active : ''}`}
                onClick={() => setSelectedColor('白色')}
              >
                白色
              </button>
              <button
                className={`${styles.specOption} ${selectedColor === '红色' ? styles.active : ''}`}
                onClick={() => setSelectedColor('红色')}
              >
                红色
              </button>
            </div>
          </div>

          <div className={styles.specGroup}>
            <label>尺寸:</label>
            <div className={styles.specOptions}>
              {['S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  className={`${styles.specOption} ${selectedSize === size ? styles.active : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.productQuantity}>
          <label>数量:</label>
          <div className={styles.quantityControl}>
            <button className={styles.quantityBtn} onClick={() => handleQuantityChange(-1)}>
              -
            </button>
            <input
              type="number"
              value={quantity}
              min="1"
              className={styles.quantityInput}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            />
            <button className={styles.quantityBtn} onClick={() => handleQuantityChange(1)}>
              +
            </button>
          </div>
          <span className={styles.stockInfo}>库存: 有货</span>
        </div>

        <div className={styles.productActions}>
          <button className={`${styles.btn} ${styles.btnPrimary} ${styles.addToCart}`}>
            加入购物车
          </button>
          <button
            className={`${styles.btn} ${styles.btnSecondary} ${styles.buyNow}`}
            onClick={handleBuyNow}
          >
            立即购买
          </button>
          <button className={`${styles.btnIcon} ${styles.favorite}`}>♡ 收藏</button>
        </div>

        <div className={styles.productServices}>
          <div className={styles.serviceItem}>
            <span className={styles.serviceIcon}>🚚</span>
            <span>免费配送</span>
          </div>
          <div className={styles.serviceItem}>
            <span className={styles.serviceIcon}>↩️</span>
            <span>7天无理由退货</span>
          </div>
          <div className={styles.serviceItem}>
            <span className={styles.serviceIcon}>🛡️</span>
            <span>正品保证</span>
          </div>
        </div>
      </div>

      <section className={styles.productDetails}>
        <div className={styles.detailsTabs}>
          <button className={`${styles.tabBtn} ${styles.active}`}>商品详情</button>
          <button className={styles.tabBtn}>规格参数</button>
          <button className={styles.tabBtn}>用户评价</button>
          <button className={styles.tabBtn}>售后服务</button>
        </div>

        <div className={styles.tabContent}>
          <div className={`${styles.tabPanel} ${styles.active}`}>
            <h3>商品详情</h3>
            <p>这里是商品的详细描述信息...</p>
            <img src={product.image} alt="商品详情" style={{ width: '100%', marginTop: '20px' }} />
          </div>
        </div>
      </section>
    </main>
  )
}
