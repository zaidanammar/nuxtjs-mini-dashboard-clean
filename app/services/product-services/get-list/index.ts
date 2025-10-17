import type { GetProductListResponse, UseGetProductListParams } from './types'
import { useAppFetcher } from '~/services/hooks'

export const useGetProductList = (params?: UseGetProductListParams) =>
  useAppFetcher<GetProductListResponse>({
    path: '/products',
    isReady: params?.isReady,
  })
