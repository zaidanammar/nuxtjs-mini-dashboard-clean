<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '#imports'
import { useGetProductList } from '~/services/product-services/get-list'
import ProductList from '~/pages/home/components/product-list/index.vue'

const route = useRoute()
const query = computed(() => route.query.q?.toString().trim() || '')

const { data: products, isLoading } = useGetProductList()

const filtered = computed(() => {
  if (!query.value) return []
  return (products.value || []).filter((p) =>
    p.title.toLowerCase().includes(query.value.toLowerCase())
  )
})
const visibleCount = ref(8)
const visibleProducts = computed(() => filtered.value.slice(0, visibleCount.value))

watch(query, () => {
  visibleCount.value = 8
})

useHead(() => ({
  title: query.value
    ? `Search results for "${query.value}" | Orange Store`
    : 'Search | Orange Store',
  meta: [
    {
      name: 'description',
      content: query.value
        ? `Browse products matching "${query.value}" on Orange Store.`
        : 'Search products on Orange Store.',
    },
  ],
}))
</script>

<template>
  <section class="max-w-7xl mx-auto px-6 py-12">
    <div class="flex flex-col gap-2 mb-8">
      <h1 class="text-2xl font-semibold text-gray-800">
        Search Results For
        <span class="text-orange-500">“{{ query }}”</span>
      </h1>

      <p v-if="filtered.length" class="text-gray-500 text-sm">
        Displaying
        <span class="text-orange-500">1 - {{ visibleProducts.length }}</span>
        of <span class="font-medium">{{ filtered.length }}</span> products
      </p>

      <p v-else-if="!isLoading" class="text-gray-500 text-sm">
        No products found for “{{ query }}”.
      </p>
    </div>

    <ProductList
      :products="filtered"
      :is-loading="isLoading"
      :page-size="8"
    />
  </section>
</template>
