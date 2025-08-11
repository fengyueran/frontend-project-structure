import type { OrderEntity } from '../model'
import { ORDER_API_ENDPOINTS } from './endpoints'

// 模拟数据存储
// eslint-disable-next-line prefer-const
let mockOrders: OrderEntity[] = [
  { 
    id: '1', 
    total: 99.99, 
    items: 2, 
    status: 'delivered',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20')
  },
  { 
    id: '2', 
    total: 11156.78, 
    items: 4, 
    status: 'shipped',
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-19')
  },
  { 
    id: '3', 
    total: 45.5, 
    items: 1, 
    status: 'pending',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  },
]

// 模拟 API 调用的辅助函数
const mockApiCall = async <T>(data: T, delay = 300): Promise<T> => {
  await new Promise((resolve) => setTimeout(resolve, delay))
  return data
}

// 根据ID获取订单
export async function fetchOrderById(id: string): Promise<OrderEntity> {
  console.log(`API Call: GET ${ORDER_API_ENDPOINTS.BASE}/${id}`)
  const order = mockOrders.find((o) => o.id === id)
  if (!order) {
    throw new Error(`订单 ${id} 不存在`)
  }
  return mockApiCall(order)
}

// 获取用户的所有订单
export async function fetchOrdersByUserId(userId: string): Promise<OrderEntity[]> {
  console.log(`API Call: GET ${ORDER_API_ENDPOINTS.USER_ORDERS}?userId=${userId}`)
  // 返回当前的模拟订单数据
  return mockApiCall([...mockOrders])
}

// 搜索用户订单
export async function searchOrdersByUserId(
  userId: string,
  searchQuery: string,
): Promise<OrderEntity[]> {
  console.log(`API Call: GET ${ORDER_API_ENDPOINTS.USER_ORDERS}?userId=${userId}&search=${searchQuery}`)

  if (!searchQuery.trim()) {
    // 如果搜索查询为空，返回所有订单
    return mockApiCall([...mockOrders])
  }

  // 根据订单ID或总价进行搜索
  const filteredOrders = mockOrders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.total.toString().includes(searchQuery.toLowerCase()),
  )

  console.log(`Found ${filteredOrders.length} orders matching "${searchQuery}"`)
  return mockApiCall(filteredOrders)
}

// 创建新订单
export async function createOrder(orderData: Omit<OrderEntity, 'id'>): Promise<OrderEntity> {
  console.log(`API Call: POST ${ORDER_API_ENDPOINTS.CREATE}`)
  const newOrder: OrderEntity = {
    id: `order-${Date.now()}`,
    ...orderData,
  }

  // 添加到模拟数据中
  mockOrders.push(newOrder)
  return mockApiCall(newOrder)
}

// 更新订单
export async function updateOrder(id: string, updates: Partial<OrderEntity>): Promise<OrderEntity> {
  console.log(`API Call: PUT ${ORDER_API_ENDPOINTS.BASE}/${id}`)
  const orderIndex = mockOrders.findIndex((o) => o.id === id)
  if (orderIndex === -1) {
    throw new Error(`订单 ${id} 不存在`)
  }

  // 更新模拟数据中的订单
  mockOrders[orderIndex] = { ...mockOrders[orderIndex], ...updates }
  return mockApiCall(mockOrders[orderIndex])
}

// 删除订单
export async function deleteOrder(id: string): Promise<boolean> {
  console.log(`API Call: DELETE ${ORDER_API_ENDPOINTS.BASE}/${id}`)

  // 检查订单是否存在
  const orderIndex = mockOrders.findIndex((o) => o.id === id)
  if (orderIndex === -1) {
    throw new Error(`订单 ${id} 不存在`)
  }

  // 模拟可能的失败情况（可选）
  if (Math.random() < 0.1) {
    // 10% 的概率失败
    throw new Error(`删除订单 ${id} 失败: 服务器错误`)
  }

  // 从模拟数据中删除订单
  mockOrders.splice(orderIndex, 1)
  console.log(`订单 ${id} 已从服务器删除，剩余订单数: ${mockOrders.length}`)

  return mockApiCall(true, 1000)
}

// 取消订单
export async function cancelOrder(id: string): Promise<OrderEntity> {
  console.log(`API Call: POST ${ORDER_API_ENDPOINTS.CANCEL.replace(':id', id)}`)
  const orderIndex = mockOrders.findIndex((o) => o.id === id)
  if (orderIndex === -1) {
    throw new Error(`订单 ${id} 不存在`)
  }

  // 更新订单状态为已取消（假设有状态字段）
  const cancelledOrder = { ...mockOrders[orderIndex], status: 'cancelled' } as OrderEntity & { status: string }
  mockOrders[orderIndex] = cancelledOrder
  return mockApiCall(cancelledOrder)
}

// 跟踪订单
export async function trackOrder(id: string): Promise<{ orderId: string; status: string; trackingInfo: string }> {
  console.log(`API Call: GET ${ORDER_API_ENDPOINTS.TRACK.replace(':id', id)}`)
  const order = mockOrders.find((o) => o.id === id)
  if (!order) {
    throw new Error(`订单 ${id} 不存在`)
  }

  const trackingData = {
    orderId: id,
    status: 'in_transit',
    trackingInfo: `订单 ${id} 正在配送中，预计明天送达`
  }
  return mockApiCall(trackingData)
}

// 获取订单历史
export async function fetchOrderHistory(userId: string): Promise<OrderEntity[]> {
  console.log(`API Call: GET ${ORDER_API_ENDPOINTS.HISTORY}?userId=${userId}`)
  // 返回所有历史订单（在实际应用中可能包含更多历史数据）
  return mockApiCall([...mockOrders])
}
