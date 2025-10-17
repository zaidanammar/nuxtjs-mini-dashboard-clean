import type { GetProductListResponse, UseGetProductListParams } from './types'
import { useAppFetcher } from '~/services/fetcher'

export const useGetProductList = (params?: UseGetProductListParams) =>
  useAppFetcher<GetProductListResponse>({
    path: '/products',
    isReady: params?.isReady,
  })
