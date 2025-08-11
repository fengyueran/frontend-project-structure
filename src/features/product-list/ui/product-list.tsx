import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { ProductCard } from './product-card'
import styles from './product-list.module.css'
import { useProductList } from '../model/use-product-list'

import type { Product } from '@/entities/product'

interface ProductListProps {
  searchResults?: Product[]
  searchQuery?: string
  onClear?: () => void
  // 向上暴露添加购物车的回调，由上层（widgets/pages）协调实际行为
  onAddToCart?: (product: Product) => void
}

export const ProductList: React.FC<ProductListProps> = ({
  searchResults,
  searchQuery: propSearchQuery,
  onClear,
  onAddToCart,
}) => {
  const navigate = useNavigate()
  const {
    products,
    loading,
    error,
    filters,
    searchQuery: reduxSearchQuery,
    currentPage,
    totalPages,
    totalProducts,
    hasNextPage,
    hasPrevPage,
    allCategories,
    allBrands,
    initializeProducts,
    setFilters,
    setSearchQuery,
    setCurrentPage,
    clearFilters,
  } = useProductList()

  const isSearchMode = !!searchResults
  const displayProducts = searchResults || products
  const currentSearchQuery = propSearchQuery || reduxSearchQuery

  // 组件挂载时初始化商品数据，仅当非搜索模式时
  useEffect(() => {
    if (!isSearchMode) {
      initializeProducts()
    }
  }, [initializeProducts, isSearchMode])

  if (isSearchMode) {
    // 在搜索模式下，不显示加载或错误，直接显示结果
  } else {
    if (loading) {
      return (
        <div className={styles.productListContainer}>
          <div className={styles.productListLoading}>
            <div className={styles.loadingSpinner}></div>
            <p>正在加载商品...</p>
          </div>
        </div>
      )
    }

    if (error) {
      return (
        <div className={styles.productListContainer}>
          <div className={styles.noProducts}>
            <div className={styles.noProductsIcon}>⚠️</div>
            <h3>加载失败</h3>
            <p>{error}</p>
          </div>
        </div>
      )
    }
  }

  return (
    <div className={styles.productListContainer}>
      {/* 搜索状态显示 */}
      {currentSearchQuery && (
        <div className={styles.searchStatus}>
          <span>
            搜索结果: "{currentSearchQuery}" (共 {displayProducts.length} 个商品)
          </span>
          <button
            onClick={() => (isSearchMode ? onClear?.() : setSearchQuery(''))}
            className={styles.clearSearchBtn}
          >
            清除搜索
          </button>
        </div>
      )}

      {/* 筛选工具栏，仅在非搜索模式显示 */}
      {!isSearchMode && (
        <div className={styles.productListToolbar}>
          <div className={styles.filterSection}>
            {/* 分类筛选 */}
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className={styles.filterSelect}
            >
              <option value="">所有分类</option>
              {allCategories.map((category: string) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {/* 品牌筛选 */}
            <select
              value={filters.brand}
              onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
              className={styles.filterSelect}
            >
              <option value="">所有品牌</option>
              {allBrands.map((brand: string) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            {/* 价格范围筛选 */}
            <div className={styles.priceRangeFilter}>
              <label>价格范围:</label>
              <input
                type="number"
                placeholder="最低价"
                value={filters.minPrice ?? ''}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    minPrice: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
              />
              <span style={{ margin: '0 8px' }}>-</span>
              <input
                type="number"
                placeholder="最高价"
                value={filters.maxPrice ?? ''}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    maxPrice: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
              />
            </div>

            {/* 清除筛选 */}
            <button onClick={clearFilters} className={styles.clearFiltersBtn}>
              清除筛选
            </button>
          </div>
        </div>
      )}

      {/* 商品网格 */}
      {displayProducts.length === 0 ? (
        <div className={styles.noProducts}>
          <div className={styles.noProductsIcon}>🔍</div>
          <h3>未找到相关商品</h3>
          <p>请尝试调整搜索条件或筛选条件</p>
          <button onClick={clearFilters} className={styles.resetFiltersBtn}>
            重置所有筛选条件
          </button>
        </div>
      ) : (
        <>
          <div className={styles.productGrid}>
            {displayProducts.map((product: Product) => (
              <ProductCard
                key={product.id}
                product={product}
                onProductClick={(product: Product) => {
                  navigate(`/product/${product.id}`)
                }}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

          {/* 分页控件，仅在非搜索模式显示 */}
          {!isSearchMode && totalPages > 1 && (
            <div className={styles.pagination}>
              <div className={styles.paginationInfo}>
                共 {totalProducts} 个商品，第 {currentPage} / {totalPages} 页
              </div>
              <div className={styles.paginationControls}>
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={!hasPrevPage}
                  className={styles.paginationBtn}
                >
                  上一页
                </button>

                {/* 页码按钮 */}
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum: number
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (currentPage <= 3) {
                    pageNum = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = currentPage - 2 + i
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`${styles.paginationBtn} ${
                        pageNum === currentPage ? styles.paginationBtnActive : ''
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                })}
              </div>

              <div className={styles.paginationControls}>
                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={!hasNextPage}
                  className={styles.paginationBtn}
                >
                  下一页
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
