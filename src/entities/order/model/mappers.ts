import type { OrderEntity } from './types'

export type OrderDto = {
  id: string
  total: number
  items?: number
}

export function mapOrderDtoToEntity(dto: OrderDto): OrderEntity {
  return {
    id: dto.id,
    total: dto.total,
    items: dto.items,
    status: 'pending', // 默认状态
    createdAt: new Date(),
    updatedAt: new Date(),
  }
}

export function mapOrderEntityToDto(entity: OrderEntity): OrderDto {
  return {
    id: entity.id,
    total: entity.total,
    items: entity.items,
  }
}

// 订单状态常量
export const OrderStatus = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus]

// 扩展的订单实体（包含状态）- 现在 OrderEntity 已包含状态字段
export type OrderWithStatus = OrderEntity

// 将基础订单转换为带状态的订单 - 现在直接返回订单实体
export function mapToOrderWithStatus(order: OrderEntity): OrderWithStatus {
  return order
}

// 将订单转换为显示格式
export function mapOrderToDisplay(order: OrderEntity) {
  return {
    id: order.id,
    totalFormatted: `$${order.total.toFixed(2)}`,
    itemsText: order.items ? `${order.items} item${order.items > 1 ? 's' : ''}` : 'No items',
    summary: `Order #${order.id} - $${order.total.toFixed(2)}`,
  }
}

// 将订单列表转换为统计信息
export function mapOrdersToStats(orders: OrderEntity[]) {
  const totalOrders = orders.length
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const totalItems = orders.reduce((sum, order) => sum + (order.items || 0), 0)
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

  return {
    totalOrders,
    totalRevenue,
    totalItems,
    averageOrderValue,
    revenueFormatted: `$${totalRevenue.toFixed(2)}`,
    averageOrderValueFormatted: `$${averageOrderValue.toFixed(2)}`,
  }
}

// 按状态分组订单
export function groupOrdersByStatus(orders: OrderWithStatus[]) {
  return orders.reduce((groups, order) => {
    const status = order.status
    if (!groups[status]) {
      groups[status] = []
    }
    groups[status].push(order)
    return groups
  }, {} as Record<OrderStatus, OrderWithStatus[]>)
}
