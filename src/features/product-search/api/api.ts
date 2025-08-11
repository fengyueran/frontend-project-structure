import { searchProducts } from '@/entities/product'
import type { Product } from '@/entities/product'

// 增强的搜索API，集成实体层的搜索功能
export async function searchProductsApi(
  query: string,
): Promise<{ items: Product[]; query: string }> {
  if (!query.trim()) {
    return { items: [], query }
  }

  const items = await searchProducts(query)
  return { items, query }
}

// 快速搜索建议API（用于搜索框自动完成）
export async function getSearchSuggestionsApi(query: string): Promise<string[]> {
  if (!query.trim() || query.length < 2) {
    return []
  }

  // 模拟搜索建议
  const suggestions = [`${query} 手机`, `${query} 电脑`, `${query} 配件`, `${query} 优惠`].filter(
    (suggestion) => suggestion.length <= 20,
  )

  return suggestions.slice(0, 5)
}
