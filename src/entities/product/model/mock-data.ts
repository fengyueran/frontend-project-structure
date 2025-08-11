import type { Product } from './types'

// 简化的产品示例数据（如果需要简单的mock数据可以使用）
// 注意：现在 API 使用 fetchAllProducts 中更完整的数据
export const simpleMockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    price: 7999,
    originalPrice: 8999,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&h=600&q=80',
    category: '电子产品',
    brand: 'Apple',
    rating: 4.8,
    reviewCount: 256,
    description: '全新iPhone 15 Pro，搭载A17 Pro芯片，钛金属设计',
    inStock: true,
    tags: ['热销', '新品'],
  },
  {
    id: '2',
    name: 'MacBook Air M3',
    price: 8999,
    originalPrice: 9999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&h=600&q=80',
    category: '电子产品',
    brand: 'Apple',
    rating: 4.9,
    reviewCount: 189,
    description: '轻薄便携的MacBook Air，搭载M3芯片，性能强劲',
    inStock: true,
    tags: ['推荐', '轻薄'],
  },
]

// 获取产品数据的函数
export const getProducts = (): Product[] => {
  return simpleMockProducts
}

// 根据ID获取单个产品
export const getProductById = (id: string): Product | undefined => {
  return simpleMockProducts.find(product => product.id === id)
}