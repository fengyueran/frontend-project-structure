import { useCallback, useEffect } from 'react'
import {
  fetchProductList,
  initializeProductData,
  setFilters,
  setSortBy,
  setSearchQuery,
  setCurrentPage,
  clearFilters,
  type ProductFilters,
  type SortOption,
} from './product-list.slice'
import { useAppDispatch, useAppSelector } from '../lib/redux-hooks'

/**
 * 商品列表功能的自定义 Hook
 * 封装了商品数据获取、状态管理等逻辑（服务器端过滤版本）
 */
export const useProductList = () => {
  const dispatch = useAppDispatch()
  const productListState = useAppSelector((state) => state.productList)

  // 初始化数据（获取分类和品牌选项）
  const initializeData = useCallback(() => {
    if (productListState.allCategories.length === 0) {
      dispatch(initializeProductData())
    }
  }, [dispatch, productListState.allCategories.length])

  // 获取产品列表（带过滤、排序、分页）
  const loadProducts = useCallback(() => {
    dispatch(fetchProductList())
  }, [dispatch])

  // 初始化产品数据
  const initializeProducts = useCallback(() => {
    initializeData()
    loadProducts()
  }, [initializeData, loadProducts])

  // 当过滤条件、排序、搜索查询或页码改变时，重新获取数据
  useEffect(() => {
    // 避免初始化时重复请求
    if (productListState.allCategories.length > 0) {
      loadProducts()
    }
  }, [
    productListState.filters,
    productListState.sortBy,
    productListState.searchQuery,
    productListState.currentPage,
    loadProducts,
    productListState.allCategories.length,
  ])

  // 设置过滤条件（会自动触发数据重新加载）
  const handleSetFilters = useCallback(
    (filters: ProductFilters) => {
      dispatch(setFilters(filters))
    },
    [dispatch],
  )

  // 设置排序（会自动触发数据重新加载）
  const handleSetSortBy = useCallback(
    (sortBy: SortOption) => {
      dispatch(setSortBy(sortBy))
    },
    [dispatch],
  )

  // 设置搜索查询（会自动触发数据重新加载）
  const handleSetSearchQuery = useCallback(
    (query: string) => {
      dispatch(setSearchQuery(query))
    },
    [dispatch],
  )

  // 设置当前页码（会自动触发数据重新加载）
  const handleSetCurrentPage = useCallback(
    (page: number) => {
      dispatch(setCurrentPage(page))
    },
    [dispatch],
  )

  // 清除所有过滤条件（会自动触发数据重新加载）
  const handleClearFilters = useCallback(() => {
    dispatch(clearFilters())
  }, [dispatch])

  return {
    // 状态
    products: productListState.products,
    loading: productListState.loading,
    error: productListState.error,
    filters: productListState.filters,
    sortBy: productListState.sortBy,
    searchQuery: productListState.searchQuery,
    currentPage: productListState.currentPage,
    totalPages: productListState.totalPages,
    totalProducts: productListState.totalProducts,
    pageSize: productListState.pageSize,
    hasNextPage: productListState.hasNextPage,
    hasPrevPage: productListState.hasPrevPage,
    allCategories: productListState.allCategories,
    allBrands: productListState.allBrands,

    // 操作方法
    initializeProducts,
    loadProducts,
    setFilters: handleSetFilters,
    setSortBy: handleSetSortBy,
    setSearchQuery: handleSetSearchQuery,
    setCurrentPage: handleSetCurrentPage,
    clearFilters: handleClearFilters,
  }
}
