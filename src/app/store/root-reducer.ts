import { combineReducers } from '@reduxjs/toolkit'
import { productListReducer } from '@/features/product-list'
import { shoppingCartReducer } from '@/features/shopping-cart'
// Entities 层的状态切片
import { userAuthReducer } from '@/entities/user'

export const rootReducer = combineReducers({
  // Entities 层的状态管理
  userAuth: userAuthReducer,
  // Features 层的状态管理
  productList: productListReducer,
  shoppingCart: shoppingCartReducer,
})
