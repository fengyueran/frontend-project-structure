import { OrderStatus, type OrderWithStatus } from '../model'

type OrderStatusProps = {
  order: OrderWithStatus
}

const statusColors = {
  [OrderStatus.PENDING]: '#ffa500',
  [OrderStatus.CONFIRMED]: '#4caf50',
  [OrderStatus.SHIPPED]: '#2196f3',
  [OrderStatus.DELIVERED]: '#8bc34a',
  [OrderStatus.CANCELLED]: '#f44336',
}

const statusLabels = {
  [OrderStatus.PENDING]: 'Pending',
  [OrderStatus.CONFIRMED]: 'Confirmed',
  [OrderStatus.SHIPPED]: 'Shipped',
  [OrderStatus.DELIVERED]: 'Delivered',
  [OrderStatus.CANCELLED]: 'Cancelled',
}

export function OrderStatusBadge({ order }: OrderStatusProps) {
  const color = statusColors[order.status]
  const label = statusLabels[order.status]

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 8px',
        borderRadius: '12px',
        backgroundColor: color,
        color: 'white',
        fontSize: '12px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
      }}
    >
      {label}
    </span>
  )
}

export function OrderStatusCard({ order }: OrderStatusProps) {
  return (
    <div
      style={{
        padding: '16px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h4>Order #{order.id}</h4>
          <p>Total: ${order.total.toFixed(2)}</p>
          {order.items != null && <p>Items: {order.items}</p>}
        </div>
        <OrderStatusBadge order={order} />
      </div>
      <div style={{ marginTop: '12px', fontSize: '14px', color: '#666' }}>
        <p>Created: {order.createdAt.toLocaleDateString()}</p>
        <p>Updated: {order.updatedAt.toLocaleDateString()}</p>
      </div>
    </div>
  )
}
