<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Button } from '#components'
import type { Product } from '~/services/product-services/get-list/types'
import ProductGrid from '~/components/shared/product-list/components/product-grid.vue'

const props = defineProps<{
  products: Product[]
  isLoading: boolean
  pageSize?: number
}>()

const limit = computed(() => props.pageSize ?? 8)
const visibleCount = ref(limit.value)

const visibleProducts = computed(() => props.products.slice(0, visibleCount.value))

const loadMore = () => {
  visibleCount.value += limit.value
}

watch(
  () => props.products,
  () => (visibleCount.value = limit.value)
)
</script>

<template>
  <div class="space-y-8">
    <ProductGrid :products="visibleProducts" :is-loading="isLoading" />

    <div v-if="visibleProducts.length < products.length && !isLoading" class="flex justify-center">
      <Button variant="primary" @click="loadMore">Muat Lebih Banyak</Button>
    </div>
  </div>
</template>
