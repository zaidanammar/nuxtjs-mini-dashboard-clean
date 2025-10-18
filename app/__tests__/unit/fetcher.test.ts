import { describe, it, expect, vi } from 'vitest'
import { useAppFetcher } from '~/services/fetcher'
import type { GetProductListResponse } from '~/services/product-services/get-list/types'

vi.mock('#app', () => ({
  useAsyncData: vi.fn((_key) => ({
    data: { value: [{ id: 1, title: 'Test Product' }] },
    pending: { value: false },
    error: { value: null },
    refresh: vi.fn(),
  })),
  useFetch: vi.fn(),
  useRuntimeConfig: vi.fn(() => ({
    public: { apiBaseUrl: 'https://fakestoreapi.com' },
  })),
}))

describe('useAppFetcher', () => {
  it('should fetch and return data properly', async () => {
    const { data, isLoading, error } = useAppFetcher<GetProductListResponse>({
      path: '/products',
      isReady: true,
    })

    expect(isLoading.value).toBe(false)
    expect(error.value).toBeNull()
    expect(data.value?.[0]!.title).toBe('Test Product')
  })
})
