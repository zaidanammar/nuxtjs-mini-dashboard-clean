<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Button } from '#components'
import type { Product } from '~/services/product-services/get-list/types';
import ProductGrid from '~/components/shared/product-list/components/product-grid.vue';

/**
 * Props
 * - products: list of all products
 * - isLoading: loading state
 * - pageSize: how many products to show per load
 */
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
  () => {
    visibleCount.value = limit.value
  }
)
</script>

<template>
  <div>
    <ProductGrid :products="visibleProducts" :is-loading="isLoading" />

    <div v-if="visibleProducts.length < products.length" class="flex justify-center mt-8">
      <Button variant="primary" @click="loadMore">
        Muat Lebih Banyak
      </Button>
    </div>
  </div>
</template>
