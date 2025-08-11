// 完整的商品信息接口（用于商品列表等功能）
export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  brand: string
  rating: number
  reviewCount: number
  description: string
  inStock: boolean
  tags: string[]
}
