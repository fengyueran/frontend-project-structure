import React, { useState } from 'react'

import { ProductSearch } from '@/features/product-search'
import { ProductList, useAppDispatch } from '@/features/product-list'
import { addToCart } from '@/features/shopping-cart'
import type { Product } from '@/entities/product'

interface ProductSearchListProps {
  className?: string
}

/**
 * Widget 组件：组合产品搜索和产品列表功能
 * 遵循 FSD 架构原则，在 widgets 层组合多个独立的 features
 */
export const ProductSearchList: React.FC<ProductSearchListProps> = ({ className }) => {
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [isSearchMode, setIsSearchMode] = useState<boolean>(false)
  const dispatch = useAppDispatch()

  const handleSearchResults = (results: Product[], query: string) => {
    setSearchResults(results)
    setSearchQuery(query)
    setIsSearchMode(true)
  }

  const handleSearchQueryChange = (query: string) => {
    if (!query.trim()) {
      handleClearSearch()
    } else {
      setSearchQuery(query)
    }
  }

  const handleClearSearch = () => {
    setSearchResults([])
    setSearchQuery('')
    setIsSearchMode(false)
  }

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart({ product, quantity: 1 }))
  }

  return (
    <div className={className}>
      {/* 独立的搜索功能 */}
      <div style={{ marginBottom: '20px' }}>
        <ProductSearch
          onSearchResults={handleSearchResults}
          onSearchQueryChange={handleSearchQueryChange}
        />
      </div>

      {/* 产品列表 */}
      <ProductList
        searchResults={isSearchMode ? searchResults : undefined}
        searchQuery={isSearchMode ? searchQuery : undefined}
        onClear={handleClearSearch}
        onAddToCart={handleAddToCart}
      />
    </div>
  )
}
