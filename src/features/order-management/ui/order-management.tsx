import React from 'react'

import { OrderSearch } from './order-search'
import { OrderItemWithActions } from './order-item-with-actions'
import styles from './order-management.module.css'
import { type OrderEntity } from '@/entities/order'
import {
  fetchOrdersByUserId,
  deleteOrder,
  mapOrdersToStats,
  OrderStatusBadge,
  OrderStatus,
} from '@/entities/order'
import { useAppSelector } from '@/entities/user'

export interface OrderManagementProps {
  className?: string
}

export const OrderManagement: React.FC<OrderManagementProps> = ({ className }) => {
  const { user } = useAppSelector((state) => state.userAuth)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [filteredOrders, setFilteredOrders] = React.useState<OrderEntity[]>([])
  const [deletingOrderIds, setDeletingOrderIds] = React.useState<Set<string>>(new Set())

  React.useEffect(() => {
    const loadOrders = async () => {
      if (user) {
        try {
          setLoading(true)
          setError(null)
          const userOrders = await fetchOrdersByUserId(user.id)
          setFilteredOrders(userOrders) // 初始化过滤后的订单
        } catch (err) {
          setError(err instanceof Error ? err.message : '加载订单失败')
        } finally {
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    }

    loadOrders()
  }, [user])

  // 处理订单删除
  const handleOrderDelete = async (orderId: string) => {
    try {
      // 添加到删除中状态
      setDeletingOrderIds((prev) => new Set(prev).add(orderId))

      // 调用 entities/order/api 中的删除 API
      const deleteResult = await deleteOrder(orderId)

      if (deleteResult) {
        // API 删除成功，重新获取最新的订单数据
        if (user) {
          const updatedOrders = await fetchOrdersByUserId(user.id)
          setFilteredOrders(updatedOrders)
        }

        // 显示成功提示
        console.log(`订单 ${orderId} 删除成功`)
      } else {
        throw new Error('删除订单失败')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除订单失败')
      console.error('删除订单时发生错误:', err)
    } finally {
      // 从删除中状态移除
      setDeletingOrderIds((prev) => {
        const newSet = new Set(prev)
        newSet.delete(orderId)
        return newSet
      })
    }
  }

  // 处理搜索结果
  const handleSearchResults = (searchResults: OrderEntity[]) => {
    setFilteredOrders(searchResults)
  }

  // 处理搜索开始
  const handleSearchStart = () => {
    // 可以在这里添加搜索开始时的逻辑，比如显示加载状态
  }

  // 处理搜索错误
  const handleSearchError = (errorMessage: string) => {
    setError(errorMessage)
  }

  if (loading) {
    return (
      <div className={`${styles.orderManagement} ${className || ''}`}>
        <div className={styles.orderManagementLoading}>
          <div className={styles.loadingSpinner}></div>
          <p>正在加载订单...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={`${styles.orderManagement} ${className || ''}`}>
        <div className={styles.orderManagementError}>
          <p>加载订单时出错: {error}</p>
          <button
            className={styles.retryButton}
            onClick={() => {
              setError(null)
              setLoading(true)
              setTimeout(() => setLoading(false), 1000)
            }}
          >
            重试
          </button>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className={`${styles.orderManagement} ${className || ''}`}>
        <div className={styles.orderManagementEmpty}>
          <p>请先登录查看订单</p>
          <a href="/login" className={styles.loginLink}>
            去登录
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.orderManagement} ${className || ''}`}>
      <div className={styles.orderManagementContent}>
        {/* 搜索功能 */}
        {user && (
          <OrderSearch
            userId={user.id}
            onSearchResults={handleSearchResults}
            onSearchStart={handleSearchStart}
            onSearchError={handleSearchError}
            className={styles.orderSearch}
          />
        )}

        {/* 订单列表 - 使用带操作的订单项 */}
        <div className={styles.orderManagementList}>
          {(() => {
            const stats = mapOrdersToStats(filteredOrders)
            // 创建状态分布统计
            const statusCounts = {
              [OrderStatus.PENDING]: 0,
              [OrderStatus.CONFIRMED]: 0,
              [OrderStatus.SHIPPED]: 0,
              [OrderStatus.DELIVERED]: 0,
              [OrderStatus.CANCELLED]: 0,
            }

            // 从真实订单数据计算状态分布
            filteredOrders.forEach((order) => {
              if (order.status in statusCounts) {
                statusCounts[order.status as OrderStatus]++
              }
            })

            return (
              <div style={{ marginBottom: '16px' }}>
                <h3 style={{ margin: '0 0 8px 0' }}>Orders ({stats.totalOrders})</h3>
                {stats.totalOrders > 0 && (
                  <>
                    <div
                      style={{
                        fontSize: '12px',
                        color: '#666',
                        display: 'flex',
                        gap: '16px',
                        flexWrap: 'wrap',
                        marginBottom: '8px',
                      }}
                    >
                      <span>Total Revenue: {stats.revenueFormatted}</span>
                      <span>Total Items: {stats.totalItems}</span>
                      <span>Avg Order Value: {stats.averageOrderValueFormatted}</span>
                    </div>
                    {/* 状态分布显示 */}
                    <div
                      style={{
                        display: 'flex',
                        gap: '8px',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ fontSize: '12px', color: '#666', marginRight: '8px' }}>
                        Status Distribution:
                      </span>
                      {Object.entries(statusCounts).map(([status, count]) => {
                        if (count === 0) return null
                        // 找到该状态的第一个订单作为示例
                        const sampleOrder = filteredOrders.find((order) => order.status === status)
                        if (!sampleOrder) return null

                        return (
                          <div
                            key={status}
                            style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                          >
                            <OrderStatusBadge order={sampleOrder} />
                            <span style={{ fontSize: '11px', color: '#999' }}>({count})</span>
                          </div>
                        )
                      })}
                    </div>
                  </>
                )}
              </div>
            )
          })()}
          <div className={styles.orderManagementItems}>
            {filteredOrders.length === 0 ? (
              <div className={styles.orderListEmpty}>
                <p>No orders found</p>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <OrderItemWithActions
                  key={order.id}
                  order={order}
                  onOrderDelete={handleOrderDelete}
                  isDeleting={deletingOrderIds.has(order.id)}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
