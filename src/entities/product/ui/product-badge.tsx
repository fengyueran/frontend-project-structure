import type { Product } from '../model'

type ProductBadgeProps = {
  product: Product
}

export function ProductBadge({ product }: ProductBadgeProps) {
  return <span title={`$${product.price.toFixed(2)}`}>{product.name}</span>
}
