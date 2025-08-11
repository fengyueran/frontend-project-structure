import { useState, useCallback } from 'react'
import { searchOrdersByUserId } from '@/entities/order'
import type { OrderEntity } from '@/entities/order'

type OrderSearchProps = {
  userId: string
  onSearchResults: (filteredOrders: OrderEntity[]) => void
  onSearchStart?: () => void
  onSearchError?: (error: string) => void
  className?: string
}

export function OrderSearch({
  userId,
  onSearchResults,
  onSearchStart,
  onSearchError,
  className,
}: OrderSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [lastSearchResultCount, setLastSearchResultCount] = useState<number | null>(null)

  // 使用 useCallback 来防止不必要的重新渲染
  const performSearch = useCallback(
    async (query: string) => {
      try {
        setIsSearching(true)
        onSearchStart?.()

        const searchResults = await searchOrdersByUserId(userId, query)
        setLastSearchResultCount(searchResults.length)
        onSearchResults(searchResults)
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : '搜索订单失败'
        onSearchError?.(errorMessage)
        console.error('搜索订单时发生错误:', error)
      } finally {
        setIsSearching(false)
      }
    },
    [userId, onSearchResults, onSearchStart, onSearchError],
  )

  const handleInputChange = (query: string) => {
    setSearchQuery(query)
  }

  const handleSearch = () => {
    performSearch(searchQuery)
  }

  const handleClear = () => {
    setSearchQuery('')
    setLastSearchResultCount(null)
    performSearch('') // 清空搜索，返回所有订单
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className={`order-search ${className || ''}`}>
      <div className="search-input-container" style={{ display: 'flex', gap: '8px' }}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="搜索订单 (订单ID或金额)..."
          className="search-input"
          disabled={isSearching}
          style={{
            flex: 1,
            padding: '8px 12px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '14px',
            opacity: isSearching ? 0.7 : 1,
          }}
        />
        <button
          onClick={handleSearch}
          disabled={isSearching}
          className="search-btn"
          style={{
            padding: '8px 16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '14px',
            cursor: isSearching ? 'not-allowed' : 'pointer',
            opacity: isSearching ? 0.7 : 1,
          }}
        >
          {isSearching ? '搜索中...' : '搜索'}
        </button>
        {searchQuery && (
          <button
            onClick={handleClear}
            disabled={isSearching}
            className="search-clear-btn"
            style={{
              padding: '8px 12px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '14px',
              cursor: isSearching ? 'not-allowed' : 'pointer',
              opacity: isSearching ? 0.7 : 1,
            }}
          >
            清空
          </button>
        )}
      </div>
      {/* 搜索状态和结果显示 */}
      {isSearching && (
        <div
          className="search-loading"
          style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}
        >
          正在搜索...
        </div>
      )}
      {!isSearching && searchQuery && lastSearchResultCount !== null && (
        <div className="search-info" style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
          找到 {lastSearchResultCount} 个匹配的订单
        </div>
      )}
    </div>
  )
}
