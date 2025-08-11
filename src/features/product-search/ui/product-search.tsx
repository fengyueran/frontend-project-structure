import React, { useState, useCallback } from 'react'
import { searchProductsApi, getSearchSuggestionsApi } from '../api/api'
import type { Product } from '@/entities/product'

interface ProductSearchProps {
  onSearchResults?: (results: Product[], query: string) => void
  onSearchQueryChange?: (query: string) => void
  placeholder?: string
  showSuggestions?: boolean
  className?: string
}

export function ProductSearch({
  onSearchResults,
  onSearchQueryChange,
  placeholder = '搜索商品...',
  showSuggestions = true,
  className = '',
}: ProductSearchProps) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestionsList, setShowSuggestionsList] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  // 获取搜索建议
  const fetchSuggestions = useCallback(
    async (searchQuery: string) => {
      if (!showSuggestions) return

      try {
        const suggestionResults = await getSearchSuggestionsApi(searchQuery)
        setSuggestions(suggestionResults)
        setShowSuggestionsList(suggestionResults.length > 0)
      } catch (error) {
        console.error('获取搜索建议失败:', error)
        setSuggestions([])
      }
    },
    [showSuggestions],
  )

  // 执行搜索
  const performSearch = useCallback(
    async (searchQuery: string) => {
      setIsSearching(true)
      setShowSuggestionsList(false)

      try {
        const results = await searchProductsApi(searchQuery)
        onSearchResults?.(results.items, results.query)
      } catch (error) {
        console.error('搜索失败:', error)
        onSearchResults?.([], searchQuery)
      } finally {
        setIsSearching(false)
      }
    },
    [onSearchResults],
  )

  // 处理输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value
    setQuery(newQuery)
    onSearchQueryChange?.(newQuery)

    // 延迟获取建议
    if (newQuery.trim().length >= 2) {
      const timeoutId = setTimeout(() => {
        fetchSuggestions(newQuery)
      }, 300)
      return () => clearTimeout(timeoutId)
    } else {
      setSuggestions([])
      setShowSuggestionsList(false)
    }
  }

  // 处理搜索提交
  const handleSearch = (searchQuery?: string) => {
    const finalQuery = searchQuery || query
    if (finalQuery.trim()) {
      performSearch(finalQuery)
    }
  }

  // 处理键盘事件
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    } else if (e.key === 'Escape') {
      setShowSuggestionsList(false)
    }
  }

  // 处理建议点击
  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion)
    handleSearch(suggestion)
  }

  return (
    <div className={`product-search-container ${className}`} style={{ position: 'relative' }}>
      <div className="search-input-wrapper" style={{ display: 'flex', alignItems: 'center' }}>
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => suggestions.length > 0 && setShowSuggestionsList(true)}
          placeholder={placeholder}
          disabled={isSearching}
          style={{
            flex: 1,
            padding: '8px 12px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '14px',
          }}
        />
        <button
          onClick={() => handleSearch()}
          disabled={isSearching || !query.trim()}
          style={{
            marginLeft: '8px',
            padding: '8px 16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isSearching || !query.trim() ? 'not-allowed' : 'pointer',
            opacity: isSearching || !query.trim() ? 0.6 : 1,
          }}
        >
          {isSearching ? '搜索中...' : '搜索'}
        </button>
      </div>

      {/* 搜索建议列表 */}
      {showSuggestionsList && suggestions.length > 0 && (
        <div
          className="suggestions-list"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: 'white',
            border: '1px solid #ddd',
            borderTop: 'none',
            borderRadius: '0 0 4px 4px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            zIndex: 1000,
            maxHeight: '200px',
            overflowY: 'auto',
          }}
        >
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              style={{
                padding: '8px 12px',
                cursor: 'pointer',
                borderBottom: index < suggestions.length - 1 ? '1px solid #eee' : 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f5f5f5'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white'
              }}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
