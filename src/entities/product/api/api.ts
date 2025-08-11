import type { Product } from '../model/types'
import type { PaginationParams, PaginatedResponse } from '@/shared/api'

// 产品过滤参数接口
export interface ProductFilterParams {
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  minRating?: number
  searchQuery?: string
}

// 排序参数接口
export interface ProductSortParams {
  sortBy?: 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc'
}

// 产品列表请求参数（组合所有参数）
export interface ProductListParams
  extends PaginationParams,
    ProductFilterParams,
    ProductSortParams {}

// 产品列表响应类型
export type ProductListResponse = ExtendedPaginatedResponse<Product>

// 扩展分页响应接口以包含pagination属性
export interface ExtendedPaginatedResponse<T> extends PaginatedResponse<T> {
  pagination: {
    currentPage: number
    totalPages: number
    totalItems: number
    pageSize: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
}

export async function fetchProductById(id: string): Promise<Product> {
  // 从完整的商品数据中查找对应的商品
  const allProducts = await fetchAllProducts()
  const product = allProducts.find((p) => p.id === id)

  if (product) {
    return Promise.resolve(product)
  }

  // 如果没找到，返回默认商品
  return Promise.resolve({
    id,
    name: 'Sample Product',
    price: 99.99,
    originalPrice: 129.99,
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&h=600&q=80',
    category: '其他',
    brand: 'Unknown',
    rating: 0,
    reviewCount: 0,
    description: '暂无描述',
    inStock: true,
    tags: [],
  })
}

export async function searchProducts(query: string): Promise<Product[]> {
  const trimmed = query.trim()
  if (!trimmed) return []

  // 获取所有商品数据
  const allProducts = await fetchAllProducts()

  // 根据查询条件过滤商品
  const searchQuery = trimmed.toLowerCase()
  const filteredProducts = allProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery) ||
      product.brand.toLowerCase().includes(searchQuery) ||
      product.category.toLowerCase().includes(searchQuery) ||
      product.description.toLowerCase().includes(searchQuery) ||
      product.tags.some((tag) => tag.toLowerCase().includes(searchQuery)),
  )

  return filteredProducts
}

// 获取所有商品的完整信息（用于商品列表功能）
export async function fetchAllProducts(): Promise<Product[]> {
  // 实际项目中这里应该调用真实的API端点
  // return await apiGet<Product[]>('/api/products')

  // 目前使用模拟数据
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'iPhone 15 Pro',
      price: 7999,
      originalPrice: 8999,
      image:
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&h=600&q=80',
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
      image:
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&h=600&q=80',
      category: '电子产品',
      brand: 'Apple',
      rating: 4.9,
      reviewCount: 189,
      description: '轻薄便携的MacBook Air，搭载M3芯片，性能强劲',
      inStock: true,
      tags: ['推荐', '轻薄'],
    },
    {
      id: '3',
      name: 'Nike Air Max 270',
      price: 899,
      originalPrice: 1299,
      image:
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&h=600&q=80',
      category: '服装鞋帽',
      brand: 'Nike',
      rating: 4.6,
      reviewCount: 342,
      description: '经典Nike Air Max系列，舒适透气，时尚百搭',
      inStock: true,
      tags: ['运动', '舒适'],
    },
    {
      id: '4',
      name: '小米智能台灯',
      price: 199,
      originalPrice: 299,
      image:
        'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=800&h=600&q=80',
      category: '家居生活',
      brand: '小米',
      rating: 4.5,
      reviewCount: 128,
      description: '智能调光台灯，护眼设计，支持App控制',
      inStock: true,
      tags: ['智能', '护眼'],
    },
    {
      id: '5',
      name: '《深入理解计算机系统》',
      price: 89,
      originalPrice: 129,
      image:
        'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&h=600&q=80',
      category: '图书音像',
      brand: '机械工业出版社',
      rating: 4.9,
      reviewCount: 567,
      description: '计算机科学经典教材，深入浅出讲解计算机系统原理',
      inStock: true,
      tags: ['经典', '教材'],
    },
    {
      id: '6',
      name: 'Samsung Galaxy S24',
      price: 5999,
      originalPrice: 6999,
      image:
        'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&h=600&q=80',
      category: '电子产品',
      brand: 'Samsung',
      rating: 4.7,
      reviewCount: 203,
      description: '三星旗舰手机，AI摄影，120Hz屏幕',
      inStock: false,
      tags: ['AI', '摄影'],
    },
  ]

  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return mockProducts
}

// 根据分类获取商品
export async function fetchProductsByCategory(category: string): Promise<Product[]> {
  const products = await fetchAllProducts()
  return products.filter((product) => product.category === category)
}

// 服务器端过滤、排序和分页的产品列表API
export async function fetchProductsWithFilters(
  params: ProductListParams,
): Promise<ProductListResponse> {
  // 在实际项目中，这里应该调用真实的API端点
  // const queryString = new URLSearchParams(params as any).toString()
  // return await apiGet<ProductListResponse>(`/api/products?${queryString}`)

  // 目前使用模拟数据来演示服务器端过滤逻辑
  const allProducts = await fetchAllProducts()
  let filteredProducts = [...allProducts]

  // 应用过滤条件
  if (params.searchQuery) {
    const query = params.searchQuery.toLowerCase()
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query),
    )
  }

  if (params.category) {
    filteredProducts = filteredProducts.filter((product) => product.category === params.category)
  }

  if (params.brand) {
    filteredProducts = filteredProducts.filter((product) => product.brand === params.brand)
  }

  if (params.minPrice !== undefined) {
    filteredProducts = filteredProducts.filter((product) => product.price >= params.minPrice!)
  }

  if (params.maxPrice !== undefined) {
    filteredProducts = filteredProducts.filter((product) => product.price <= params.maxPrice!)
  }

  if (params.inStock) {
    filteredProducts = filteredProducts.filter((product) => product.inStock)
  }

  if (params.minRating && params.minRating > 0) {
    filteredProducts = filteredProducts.filter((product) => product.rating >= params.minRating!)
  }

  // 应用排序
  switch (params.sortBy) {
    case 'price-asc':
      filteredProducts.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      filteredProducts.sort((a, b) => b.price - a.price)
      break
    case 'rating-desc':
      filteredProducts.sort((a, b) => b.rating - a.rating)
      break
    case 'name-asc':
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
      break
    default:
      // 默认排序保持原有顺序
      break
  }

  // 应用分页
  const pageSize = params.pageSize || 10
  const page = params.page || 1
  const totalItems = filteredProducts.length
  const totalPages = Math.ceil(totalItems / pageSize)
  const startIndex = (page - 1) * pageSize
  const endIndex = startIndex + pageSize
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 500))

  return {
    data: paginatedProducts,
    total: totalItems,
    page: page,
    limit: pageSize,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
    pagination: {
      currentPage: page,
      totalPages,
      totalItems,
      pageSize,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  }
}
