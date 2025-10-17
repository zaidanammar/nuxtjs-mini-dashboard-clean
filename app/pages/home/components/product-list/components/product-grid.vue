<template>
  <div>
    <!-- Loading State -->
    <div v-if="isLoading" class="text-center text-gray-500 py-20">Memuat Produk...</div>

    <!-- Empty State -->
    <div v-else-if="!products?.length" class="text-center text-gray-400 py-20">
      Oops, Tidak ada produk ditemukan :(
    </div>

    <!-- Product List -->
    <div v-else class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
      <ProductCard v-for="p in products" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<script setup lang="ts">
import ProductCard from '~/pages/home/components/product-list/components/product-card.vue';
import type { Product } from '~/services/product-services/get-list/types';

defineProps<{
  products: Product[]
  isLoading: boolean
}>()
</script>
