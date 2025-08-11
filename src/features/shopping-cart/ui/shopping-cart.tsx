import { removeFromCart, updateQuantity, clearCart } from '../model/shopping-cart.slice'
import { useAppSelector, useAppDispatch } from '../lib/redux-hooks'
import styles from './shopping-cart.module.css'

import { createOrder } from '@/entities/order'
import { ProductBadge } from '@/entities/product'

interface ShoppingCartProps {
  isOpen: boolean
  onClose: () => void
}

export function ShoppingCart({ isOpen, onClose }: ShoppingCartProps) {
  const dispatch = useAppDispatch()
  const { items, totalPrice, totalItems } = useAppSelector((state) => state.shoppingCart)

  const handleRemoveItem = (productId: string) => {
    dispatch(removeFromCart(productId))
  }

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      dispatch(removeFromCart(productId))
    } else {
      dispatch(updateQuantity({ productId, quantity }))
    }
  }

  const handleClearCart = () => {
    dispatch(clearCart())
  }

  const handleCheckout = async () => {
    try {
      // 创建订单数据
      const orderData = {
        total: totalPrice,
        items: items.length,
        status: 'pending' as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      // 调用订单创建接口
      const newOrder = await createOrder(orderData)

      // 清空购物车
      dispatch(clearCart())

      // 关闭购物车
      onClose()

      // 显示成功消息
      alert(`订单创建成功！\n订单号: ${newOrder.id}\n总金额: ¥${newOrder.total.toLocaleString()}`)
    } catch (error) {
      console.error('创建订单失败:', error)
      alert('创建订单失败，请重试')
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* 遮罩层 */}
      <div className={styles.cartOverlay} onClick={onClose}></div>

      {/* 购物车侧边栏 */}
      <div className={styles.shoppingCart}>
        <div className={styles.cartHeader}>
          <h2>购物车 ({totalItems})</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.cartContent}>
          {items.length === 0 ? (
            <div className={styles.emptyCart}>
              <div className={styles.emptyCartIcon}>🛒</div>
              <h3>购物车是空的</h3>
              <p>快去挑选心仪的商品吧！</p>
            </div>
          ) : (
            <>
              <div className={styles.cartItems}>
                {items.map((item) => (
                  <div key={item.product.id} className={styles.cartItem}>
                    <div className={styles.itemImage}>
                      <img src={item.product.image} alt={item.product.name} loading="lazy" />
                    </div>

                    <div className={styles.itemDetails}>
                      <div className={styles.itemName}>
                        <ProductBadge product={item.product} />
                      </div>
                      <p className={styles.itemBrand}>{item.product.brand}</p>
                      <div className={styles.itemPrice}>
                        <span className={styles.currentPrice}>
                          ¥{item.product.price.toLocaleString()}
                        </span>
                        {item.product.originalPrice && (
                          <span className={styles.originalPrice}>
                            ¥{item.product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={styles.itemControls}>
                      <div className={styles.quantityControls}>
                        <button
                          className={styles.quantityBtn}
                          onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className={styles.quantity}>{item.quantity}</span>
                        <button
                          className={styles.quantityBtn}
                          onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>

                      <div className={styles.itemTotal}>
                        ¥{(item.product.price * item.quantity).toLocaleString()}
                      </div>

                      <button
                        className={styles.removeBtn}
                        onClick={() => handleRemoveItem(item.product.id)}
                        title="移除商品"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.cartActions}>
                <button className={styles.clearCartBtn} onClick={handleClearCart}>
                  清空购物车
                </button>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.cartFooter}>
            <div className={styles.cartSummary}>
              <div className={styles.summaryRow}>
                <span>商品数量:</span>
                <span>{totalItems} 件</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.total}`}>
                <span>总计:</span>
                <span className={styles.totalAmount}>¥{totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <button className={styles.checkoutBtn} onClick={handleCheckout}>
              去结算
            </button>
          </div>
        )}
      </div>
    </>
  )
}
