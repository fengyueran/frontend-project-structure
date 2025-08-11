import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Product } from '@/entities/product'

// 购物车商品接口
export interface CartItem {
  product: Product
  quantity: number
  selectedSpecs?: {
    color?: string
    size?: string
    [key: string]: string | undefined
  }
}

// 购物车状态接口
export interface ShoppingCartState {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  isOpen: boolean
  loading: boolean
  error: string | null
}

// 初始状态
const initialState: ShoppingCartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  isOpen: false,
  loading: false,
  error: null,
}

// 辅助函数：计算总数量和总价格
const calculateTotals = (items: CartItem[]) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  return { totalItems, totalPrice }
}

// 创建slice
const shoppingCartSlice = createSlice({
  name: 'shoppingCart',
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{
        product: Product
        quantity?: number
        specs?: CartItem['selectedSpecs']
      }>,
    ) => {
      const { product, quantity = 1, specs } = action.payload

      // 查找是否已存在相同商品和规格的项目
      const existingItemIndex = state.items.findIndex(
        (item) =>
          item.product.id === product.id &&
          JSON.stringify(item.selectedSpecs) === JSON.stringify(specs),
      )

      if (existingItemIndex >= 0) {
        // 如果存在，增加数量
        state.items[existingItemIndex].quantity += quantity
      } else {
        // 如果不存在，添加新项目
        state.items.push({
          product,
          quantity,
          selectedSpecs: specs,
        })
      }

      // 重新计算总计
      const totals = calculateTotals(state.items)
      state.totalItems = totals.totalItems
      state.totalPrice = totals.totalPrice
    },

    removeFromCart: (state, action: PayloadAction<string>) => {
      const productId = action.payload

      state.items = state.items.filter((item) => item.product.id !== productId)

      // 重新计算总计
      const totals = calculateTotals(state.items)
      state.totalItems = totals.totalItems
      state.totalPrice = totals.totalPrice
    },

    updateQuantity: (state, action: PayloadAction<{ productId: string; quantity: number }>) => {
      const { productId, quantity } = action.payload

      const itemIndex = state.items.findIndex((item) => item.product.id === productId)

      if (itemIndex >= 0) {
        if (quantity <= 0) {
          // 如果数量为0或负数，移除商品
          state.items.splice(itemIndex, 1)
        } else {
          // 更新数量
          state.items[itemIndex].quantity = quantity
        }

        // 重新计算总计
        const totals = calculateTotals(state.items)
        state.totalItems = totals.totalItems
        state.totalPrice = totals.totalPrice
      }
    },

    clearCart: (state) => {
      state.items = []
      state.totalItems = 0
      state.totalPrice = 0
    },

    toggleCart: (state) => {
      state.isOpen = !state.isOpen
    },

    openCart: (state) => {
      state.isOpen = true
    },

    closeCart: (state) => {
      state.isOpen = false
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

// 导出actions
export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  toggleCart,
  openCart,
  closeCart,
  setLoading,
  setError,
} = shoppingCartSlice.actions

// 导出reducer
export const shoppingCartReducer = shoppingCartSlice.reducer
