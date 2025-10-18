<template>
  <div>
    <div
      v-if="isLoading"
      class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <div
        v-for="n in 8"
        :key="n"
        class="h-[320px] bg-gray-100 rounded-xl animate-pulse"
      ></div>
    </div>

    <div v-else-if="!products?.length" class="text-center text-gray-400 py-20">
      Oops, Tidak ada produk ditemukan 😢
    </div>

    <div v-else class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
        class="opacity-0 animate-fade-in"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import ProductCard from '~/components/shared/product-list/components/product-card.vue'
import type { Product } from '~/services/product-services/get-list/types'

defineProps<{
  products: Product[]
  isLoading: boolean
}>()
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.4s ease forwards;
}
</style>
