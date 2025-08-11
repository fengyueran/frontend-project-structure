// 导出UI组件
export { OrderStatusBadge, OrderStatusCard } from './ui/order-status'

// 导出类型
export type { OrderEntity } from './model/types'

// 导出映射器和类型
export type { OrderDto, OrderWithStatus } from './model/mappers'
export { OrderStatus } from './model/mappers'
export {
  mapOrderDtoToEntity,
  mapOrderEntityToDto,
  mapToOrderWithStatus,
  mapOrderToDisplay,
  mapOrdersToStats,
  groupOrdersByStatus,
} from './model/mappers'

// 导出验证器
export {
  isValidOrderId,
  validateOrder,
  validateOrderTotal,
  validateOrderItems,
  isEmptyOrder,
  isLargeOrder,
} from './model/validators'

// 导出API函数
export { fetchOrdersByUserId, searchOrdersByUserId, createOrder, deleteOrder } from './api/api'
