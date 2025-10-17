import type { GetProductDetailResponse, UseGetProductDetailParams } from './types'
import { useAppFetcher } from '~/services/hooks'

export const useGetProductDetail = (params?: UseGetProductDetailParams) =>
  useAppFetcher<GetProductDetailResponse>({
    path: `/products/${params?.productID}`,
    isReady: params?.isReady,
  })
