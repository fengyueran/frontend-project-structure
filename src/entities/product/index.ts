// UI Components
export { ProductBadge } from './ui'
export { ProductCard, ProductCard as ProductCardWithAssets } from './ui/product-card'

// Types
export type { Product } from './model'

// Mock Data
export { simpleMockProducts, getProducts, getProductById } from './model'

// API Functions
export {
  fetchProductById,
  searchProducts,
  fetchAllProducts,
  fetchProductsByCategory,
  fetchProductsWithFilters
} from './api'
export type {
  ProductFilterParams,
  ProductSortParams,
  ProductListParams,
  ProductListResponse,
  ExtendedPaginatedResponse
} from './api'
