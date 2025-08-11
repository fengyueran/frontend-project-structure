import { useDispatch, useSelector } from 'react-redux'
import type { TypedUseSelectorHook } from 'react-redux'
import type { ThunkDispatch, Action } from '@reduxjs/toolkit'
import type { ShoppingCartState } from '../model/shopping-cart.slice'

// 本地 typed hooks for product-list feature
type Dispatch = ThunkDispatch<{ shoppingCart: ShoppingCartState }, unknown, Action>

export const useAppDispatch = () => useDispatch<Dispatch>()
export const useAppSelector: TypedUseSelectorHook<{ shoppingCart: ShoppingCartState }> = useSelector
