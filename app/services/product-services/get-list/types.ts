export type Product = {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
}

export type GetProductListResponse = Array<Product>

export type UseGetProductListParams = {
  isReady?: boolean
}
