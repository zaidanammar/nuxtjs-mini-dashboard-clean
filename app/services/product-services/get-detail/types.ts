import type { Product } from '~/services/product-services/get-list/types'

export type GetProductDetailResponse = Product

export type UseGetProductDetailParams = {
  productID: number
  isReady?: boolean
}
