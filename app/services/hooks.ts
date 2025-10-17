import { ref, watchEffect } from 'vue'
import { apiClient } from '~/services/api-client'

export interface UseAppFetcherParams<T> {
  path: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: Record<string, any>
  params?: Record<string, any>
  isReady?: boolean
}

export function useAppFetcher<T>({
  path,
  method = 'GET',
  body,
  params,
  isReady = true,
}: UseAppFetcherParams<T>) {
  const data = ref<T | null>(null)
  const isLoading = ref(false)
  const error = ref<Error | null>(null)

  const fetchData = async () => {
    try {
      isLoading.value = true
      const response = await apiClient.request<T>({
        url: path,
        method,
        data: body,
        params,
      })
      data.value = response.data
    } catch (err: any) {
      error.value = err
      console.error(`[useAppFetcher] Failed to fetch ${path}`, err)
    } finally {
      isLoading.value = false
    }
  }

  watchEffect(() => {
    if (isReady) {
      fetchData()
    }
  })

  return {
    data,
    isLoading,
    error,
    refetch: fetchData,
  }
}
