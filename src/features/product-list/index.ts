// 导出商品列表相关组件和类型
export { ProductList } from './ui/product-list'
export { ProductCard } from './ui/product-card'

// 导出类型
export type { Product } from '../../entities/product/model'

// 导出actions和thunks
export {
  setFilters,
  setSortBy,
  setSearchQuery,
  setCurrentPage,
  clearFilters,
  fetchProductList,
  initializeProductData,
  productListReducer,
} from './model/product-list.slice'

// 导出 hooks
export { useAppDispatch, useAppSelector } from './lib/redux-hooks'
