<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useGetProductList } from '~/services/product-services/get-list'
import ProductList from '~/pages/home/components/product-list/index.vue'
import { toApiCategory, toDisplayName } from '~/utils/category-map'

const route = useRoute()
const slug = computed(() => route.params.category?.toString() || '')
const apiCategory = computed(() => toApiCategory(slug.value))
const displayName = computed(() => toDisplayName(apiCategory.value))

const { data: products, isLoading } = useGetProductList({ isReady: true })

const filtered = computed(() => {
  if (!apiCategory.value) return []
  return (products.value || []).filter(
    (p) => p.category.toLowerCase() === apiCategory.value.toLowerCase()
  )
})

const visibleCount = ref(8)
const visibleProducts = computed(() => filtered.value.slice(0, visibleCount.value))
watch(apiCategory, () => (visibleCount.value = 8))

useHead(() => ({
  title: `${displayName.value} | Orange Store`,
  meta: [
    {
      name: 'description',
      content: `Browse our latest products in the "${displayName.value}" category on Orange Store.`,
    },
  ],
}))
</script>

<template>
  <section class="max-w-7xl mx-auto px-6 py-12">
    <div class="flex flex-col gap-2 mb-8">
      <h1 class="text-2xl font-semibold text-gray-800">{{ displayName }}</h1>

      <p v-if="filtered.length" class="text-gray-500 text-sm">
        Displaying
        <span class="text-orange-500">1 - {{ visibleProducts.length }}</span>
        of <span class="font-medium">{{ filtered.length }}</span> products
      </p>

      <p v-else-if="!isLoading" class="text-gray-500 text-sm">
        No products found in “{{ displayName }}”.
      </p>
    </div>

    <ProductList
      :products="filtered"
      :is-loading="isLoading"
      :page-size="8"
    />
  </section>
</template>
