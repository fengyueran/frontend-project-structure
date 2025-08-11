import type { OrderEntity } from './types'

export function isValidOrderId(id: string): boolean {
  return typeof id === 'string' && id.trim().length > 0
}

export function validateOrder(order: OrderEntity): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!isValidOrderId(order.id)) {
    errors.push('Invalid order id')
  }

  if (typeof order.total !== 'number' || Number.isNaN(order.total) || order.total < 0) {
    errors.push('Invalid order total')
  }

  if (order.items != null && (typeof order.items !== 'number' || order.items < 0)) {
    errors.push('Invalid order items')
  }

  return { valid: errors.length === 0, errors }
}

export function validateOrderTotal(total: number): boolean {
  return typeof total === 'number' && total >= 0 && total <= 999999
}

// 验证订单商品数量
export function validateOrderItems(items: number): boolean {
  return typeof items === 'number' && items >= 0 && items <= 1000
}

// 检查订单是否为空订单
export function isEmptyOrder(order: OrderEntity): boolean {
  return order.total === 0 || (order.items != null && order.items === 0)
}

// 检查订单是否为大额订单
export function isLargeOrder(order: OrderEntity, threshold = 1000): boolean {
  return order.total >= threshold
}
