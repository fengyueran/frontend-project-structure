import React from 'react'
import type { OrderEntity } from '@/entities/order'
import { OrderStatusBadge } from '@/entities/order'

type OrderItemWithActionsProps = {
  order: OrderEntity
  onOrderClick?: (order: OrderEntity) => void
  onOrderDelete?: (orderId: string) => void
  isDeleting?: boolean
}

export function OrderItemWithActions({
  order,
  onOrderClick,
  onOrderDelete,
  isDeleting = false,
}: OrderItemWithActionsProps) {
  const isLarge = order.total > 1000 // 简化的大额订单判断

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation() // 防止触发订单点击事件

    if (window.confirm(`确定要删除订单 ${order.id} 吗？此操作不可恢复。`)) {
      onOrderDelete?.(order.id)
    }
  }

  return (
    <div
      className="order-item-with-actions"
      onClick={() => onOrderClick?.(order)}
      style={{
        cursor: onOrderClick ? 'pointer' : 'default',
        padding: '12px',
        border: isLarge ? '2px solid #f39c12' : '1px solid #e0e0e0',
        borderRadius: '8px',
        marginBottom: '8px',
        position: 'relative',
        opacity: isDeleting ? 0.6 : 1,
        pointerEvents: isDeleting ? 'none' : 'auto',
        backgroundColor: isLarge ? '#fff8e1' : 'white',
        boxShadow: isLarge ? '0 2px 8px rgba(243, 156, 18, 0.2)' : '0 1px 3px rgba(0, 0, 0, 0.1)',
      }}
    >
      {/* 订单信息显示 */}
      <div style={{ marginBottom: '8px' }}>
        <div
          style={{
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            marginBottom: '4px',
          }}
        >
          <h4 style={{ margin: 0, fontSize: '16px' }}>订单 #{order.id}</h4>

          <OrderStatusBadge order={order} />
          {/* 大额订单标识 */}
          {isLarge && (
            <div
              style={{
                backgroundColor: '#f39c12',
                color: 'white',
                fontSize: '10px',
                padding: '2px 6px',
                borderRadius: '4px',
                fontWeight: 'bold',
                zIndex: 1,
              }}
            >
              大额订单
            </div>
          )}
        </div>
        <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
          总金额: ¥{order.total.toFixed(2)}
        </p>
        {order.items && (
          <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>商品数量: {order.items}</p>
        )}
      </div>

      {/* 删除按钮 */}
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className="delete-order-btn"
        style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          background: '#ff4757',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          padding: '4px 8px',
          fontSize: '12px',
          cursor: isDeleting ? 'not-allowed' : 'pointer',
          opacity: isDeleting ? 0.5 : 1,
          zIndex: 2,
        }}
        title="删除订单"
      >
        {isDeleting ? '删除中...' : '删除'}
      </button>
    </div>
  )
}
