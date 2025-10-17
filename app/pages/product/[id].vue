<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { useGetProductDetail } from '~/services/product-services/get-detail'

const route = useRoute()
const id = computed(() => Number(route.params.id))

const { data: product, isLoading } = useGetProductDetail({
  productID: id.value,
  isReady: !!id.value,
})

const categorySlug = computed(() => {
  if (!product.value) return null
  const found = Object.entries(CATEGORY_MAP).find(
    ([, apiValue]) => apiValue === product.value?.category
  )
  return found ? found[0] : null
})

const breadcrumb = computed(() => {
  if (!product.value || !categorySlug.value) return []

  const categoryItem = menuItems.find((item) => item.path === `/category/${categorySlug.value}`)

  return [
    { label: 'Home', to: '/' },
    { label: categoryItem?.label ?? categorySlug.value, to: categoryItem?.path },
    { label: product.value.title, to: `/product/${id.value}` },
  ]
})

useHead(() => ({
  title: product.value
    ? `${product.value.title} | Orange Store`
    : 'Product Detail | Orange Store',
  meta: [
    {
      name: 'description',
      content: product.value?.description || 'Product detail page',
    },
  ],
}))
</script>

<template>
  <section class="max-w-7xl mx-auto px-6 py-10">
   <UBreadcrumb :items="breadcrumb" />

    <div class="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10 items-start">
      <div
        class="bg-[#EEF2F7] rounded-2xl flex justify-center items-center min-h-[420px]"
      >
        <template v-if="isLoading">
          <div class="animate-pulse bg-gray-200 h-[420px] w-full rounded-xl" />
        </template>
        <template v-else-if="product">
          <NuxtImg
            :src="product.image"
            :alt="product.title"
            class="max-h-[420px] object-contain"
            loading="lazy"
          />
        </template>
      </div>

      <div class="space-y-4">
        <template v-if="isLoading">
          <div class="animate-pulse bg-gray-200 h-8 w-3/4 rounded" />
          <div class="animate-pulse bg-gray-200 h-6 w-1/3 rounded" />
          <div class="animate-pulse bg-gray-200 h-4 w-full rounded" />
          <div class="animate-pulse bg-gray-200 h-4 w-5/6 rounded" />
          <div class="animate-pulse bg-gray-200 h-10 w-full rounded" />
        </template>

        <template v-else-if="product">
          <h1 class="text-2xl md:text-3xl font-semibold text-gray-800 leading-tight">
            {{ product.title }}
          </h1>

          <p class="text-orange-500 font-bold text-xl">
            $ {{ product.price.toFixed(2) }}
          </p>

          <p class="text-gray-600 leading-relaxed">
            {{ product.description }}
          </p>

          <button
            disabled
            class="w-full bg-gray-100 text-gray-500 py-3 rounded-lg font-medium mt-6"
          >
            Sold out!
          </button>
        </template>

        <template v-else>
          <p class="text-gray-500 text-sm">Product not found.</p>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.animate-pulse {
  animation: pulse 1.8s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}
</style>
