import { ref, shallowRef, watchEffect } from 'vue'
import { useAsyncData, useFetch, useRuntimeConfig } from '#app'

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
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBaseUrl
  const data = shallowRef<T | null>(null)
  const isLoading = ref(false)
  const error = ref<Error | null>(null)

  const fullUrl = `${baseURL}${path}`

  const {
    data: asyncData,
    pending,
    error: asyncError,
    refresh,
  } = useAsyncData<T>(
    fullUrl,
    async () => {
      const { data, error } = await useFetch<T>(fullUrl, {
        method: method as any,
        body,
        query: params,
        server: true,
      })
      if (error.value) throw error.value
      return data.value as T
    },
    {
      immediate: isReady,
      lazy: false,
      server: true,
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

  return { data, isLoading, error, refetch }
}
