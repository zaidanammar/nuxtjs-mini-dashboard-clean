<template>
  <NuxtLink
    :to="`/product/${product.id}`"
    class="group flex flex-col bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
  >
    <div class="bg-gray-100 flex items-center justify-center h-64">
      <img
        :src="product.image"
        :alt="product.title"
        class="object-contain w-48 h-48 transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
    </div>

    <div class="p-4 flex flex-col gap-1.5">
      <div class="flex items-center text-sm text-gray-600">
          <span class="font-medium">{{ displayCategory }}</span>
        <span class="flex items-center ml-2 text-orange-500 text-sm font-semibold">
          <UIcon name="i-lucide-star" class="w-4 h-4 mr-1" />
          4.2
        </span>
        <span class="text-gray-400 text-sm font-normal ml-1">(120)</span>
      </div>

      <h3 class="font-semibold text-gray-900 text-[15px] leading-snug line-clamp-2">
        {{ product.title }}
      </h3>

      <p class="text-[15px] font-semibold text-gray-900 mt-2">
        $ {{ product.price.toFixed(2) }}
      </p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { toDisplayName } from '~/utils/category-map'
import type { Product } from '~/services/product-services/get-list/types';

const props = defineProps<{
  product: Product
}>()

const displayCategory = computed(() => toDisplayName(props.product.category))
</script>
