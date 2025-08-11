import { useDispatch, useSelector } from 'react-redux'
import type { TypedUseSelectorHook } from 'react-redux'
import type { ThunkDispatch, Action } from '@reduxjs/toolkit'
import type { ProductListState } from '../model/product-list.slice'

// 本地 typed hooks for product-list feature
type Dispatch = ThunkDispatch<{ productList: ProductListState }, unknown, Action>

export const useAppDispatch = () => useDispatch<Dispatch>()
export const useAppSelector: TypedUseSelectorHook<{ productList: ProductListState }> = useSelector
