type CategorySlug = 'men' | 'women' | 'electronics' | 'jewelery'

export const CATEGORY_MAP: Record<CategorySlug, string> = {
  men: "men's clothing",
  women: "women's clothing",
  electronics: 'electronics',
  jewelery: 'jewelery',
}

export const DISPLAY_MAP: Record<string, string> = {
  "men's clothing": "Men's Clothing",
  "women's clothing": "Women's Clothing",
  electronics: 'Electronics',
  jewelery: 'Jewelry',
}

export function toApiCategory(slug: string): string {
  if (slug in CATEGORY_MAP) {
    return CATEGORY_MAP[slug as CategorySlug]
  }
  return slug
}

export function toDisplayName(apiCategory: string): string {
  return DISPLAY_MAP[apiCategory] || apiCategory
}

export const menuItems = [
  { label: 'Men', path: '/category/men', category: "men's clothing" },
  { label: 'Women', path: '/category/women', category: "women's clothing" },
  { label: 'Jewelry', path: '/category/jewelery', category: 'jewelery' },
  { label: 'Electronic', path: '/category/electronics', category: 'electronics' },
]
