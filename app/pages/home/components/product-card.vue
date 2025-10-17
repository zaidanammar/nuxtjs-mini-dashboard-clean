<template>
  <div
    class="group border border-gray-200 rounded-xl p-4 hover:shadow-md transition cursor-pointer"
    @click="$router.push(`/product/${product.id}`)"
  >
    <div class="flex justify-center items-center h-48 bg-gray-50 rounded-lg overflow-hidden">
      <NuxtImg
        :src="product.image"
        :alt="product.title"
        class="h-full object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </div>

    <div class="mt-4 space-y-1">
      <h3 class="text-gray-800 font-medium line-clamp-2">
        {{ product.title }}
      </h3>
      <p class="text-sm text-gray-500 capitalize">{{ product.category }}</p>
      <p class="text-lg font-semibold text-orange-500">${{ product.price }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/services/product-services/get-list/types';

defineProps<{
  product: Product
}>()
</script>
