import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import type { Product } from '@/entities/product'
import type { ProductListParams } from '@/entities/product'
import { fetchProductsWithFilters, fetchAllProducts } from '@/entities/product'

// 筛选条件接口
export interface ProductFilters {
  category: string
  brand: string
  priceRange: [number, number]
  inStock: boolean
  rating: number
}

// 排序选项类型
export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc'

// 商品列表状态接口
export interface ProductListState {
  products: Product[]
  loading: boolean
  error: string | null
  filters: ProductFilters
  sortBy: SortOption
  searchQuery: string
  currentPage: number
  totalPages: number
  totalProducts: number
  pageSize: number
  hasNextPage: boolean
  hasPrevPage: boolean
  // 用于获取分类和品牌选项的全量数据
  allCategories: string[]
  allBrands: string[]
}

// 初始状态
const initialState: ProductListState = {
  products: [],
  loading: false,
  error: null,
  filters: {
    category: '',
    brand: '',
    priceRange: [0, 10000],
    inStock: false,
    rating: 0,
  },
  sortBy: 'default',
  searchQuery: '',
  currentPage: 1,
  totalPages: 1,
  totalProducts: 0,
  pageSize: 12,
  hasNextPage: false,
  hasPrevPage: false,
  allCategories: [],
  allBrands: [],
}

// 异步thunk：获取产品列表（带过滤、排序、分页）
export const fetchProductList = createAsyncThunk(
  'productList/fetchProductList',
  async (_, { getState }) => {
    const state = getState() as { productList: ProductListState }
    const { filters, sortBy, searchQuery, currentPage, pageSize } = state.productList

    const params: ProductListParams = {
      page: currentPage,
      pageSize,
      category: filters.category || undefined,
      brand: filters.brand || undefined,
      minPrice: filters.priceRange[0] > 0 ? filters.priceRange[0] : undefined,
      maxPrice: filters.priceRange[1] < 10000 ? filters.priceRange[1] : undefined,
      inStock: filters.inStock || undefined,
      minRating: filters.rating > 0 ? filters.rating : undefined,
      searchQuery: searchQuery || undefined,
      sortBy: sortBy !== 'default' ? sortBy : undefined,
    }

    return await fetchProductsWithFilters(params)
  },
)

// 异步thunk：初始化数据（获取所有分类和品牌）
export const initializeProductData = createAsyncThunk(
  'productList/initializeProductData',
  async () => {
    const allProducts = await fetchAllProducts()
    const categories = Array.from(new Set(allProducts.map((p) => p.category)))
    const brands = Array.from(new Set(allProducts.map((p) => p.brand)))
    return { categories, brands }
  },
)

export const productListSlice = createSlice({
  name: 'productList',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<ProductFilters>) => {
      state.filters = action.payload
      state.currentPage = 1 // 重置到第一页
    },
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload
      state.currentPage = 1 // 重置到第一页
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
      state.currentPage = 1 // 重置到第一页
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
    clearFilters: (state) => {
      state.filters = initialState.filters
      state.searchQuery = ''
      state.sortBy = 'default'
      state.currentPage = 1
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchProductList
      .addCase(fetchProductList.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProductList.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload.data
        state.totalPages = action.payload.pagination.totalPages
        state.totalProducts = action.payload.pagination.totalItems
        state.hasNextPage = action.payload.pagination.hasNextPage
        state.hasPrevPage = action.payload.pagination.hasPrevPage
      })
      .addCase(fetchProductList.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || '获取产品列表失败'
      })
      // initializeProductData
      .addCase(initializeProductData.fulfilled, (state, action) => {
        state.allCategories = action.payload.categories
        state.allBrands = action.payload.brands
      })
  },
})

// 导出actions
export const { setFilters, setSortBy, setSearchQuery, setCurrentPage, clearFilters } =
  productListSlice.actions

// 导出reducer
export const productListReducer = productListSlice.reducer
