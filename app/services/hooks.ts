import { ref, shallowRef, watchEffect } from 'vue'
import { apiClient } from '~/services/api-client'
import { useAsyncData, useNuxtApp } from '#app'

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
  const nuxtApp = useNuxtApp()
  const data = shallowRef<T | null>(null)
  const isLoading = ref(false)
  const error = ref<Error | null>(null)

  const cacheKey = path + JSON.stringify(params || {})

  const {
    data: asyncData,
    pending,
    error: asyncError,
    refresh,
  } = useAsyncData<T>(
    cacheKey,
    async () => {
      const response = await apiClient.request<T>({
        url: path,
        method,
        data: body,
        params,
      })
      return response.data
    },
    {
      server: nuxtApp.payload.serverRendered,
      immediate: true,
      lazy: false,
      transform: (res) => res,
    }
  )

  watchEffect(() => {
    data.value = asyncData.value
    isLoading.value = pending.value
    if (asyncError.value) error.value = asyncError.value as Error
  })

  const refetch = async () => {
    isLoading.value = true
    try {
      await refresh()
    } finally {
      isLoading.value = false
    }
  }

  return {
    data,
    isLoading,
    error,
    refetch,
  }
}
