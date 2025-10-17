<script setup lang="ts">
import { ref, computed } from 'vue'
import { useFilterStore } from '~/stores/filters'
import { useGetProductList } from '~/services/product-services/get-list'
import HeroSection from './components/hero-section.vue'
import ProductGrid from './components/product-grid.vue'
import Button from '~/components/button.vue'

const store = useFilterStore()
const { data: products, isLoading } = useGetProductList()

const visibleCount = ref(8)

const categories = ref([
  'All',
  'electronics',
  'jewelery',
  "men's clothing",
  "women's clothing",
])

const filtered = computed(() => {
  let list = products.value || []
  if (store.category !== 'All')
    list = list.filter((p) => p.category === store.category)
  if (store.search)
    list = list.filter((p) =>
      p.title.toLowerCase().includes(store.search.toLowerCase())
    )
  return list
})

const visibleProducts = computed(() => filtered.value.slice(0, visibleCount.value))

const loadMore = () => (visibleCount.value += 8)
</script>

<template>
  <div>
    <HeroSection />

    <section class="max-w-7xl mx-auto px-6 mt-12 mb-16 space-y-10">
      <div
        class="flex flex-col md:flex-row justify-between items-center gap-4 pb-4"
      >
        <h2 class="text-xl font-semibold text-gray-800">All Products</h2>

        <div class="relative">
          <USelect
            v-model="store.category"
            :items="categories"
            placeholder="Select category"
            class="w-48"
            size="lg"
            />
        </div>
      </div>

      <ProductGrid :products="visibleProducts" :is-loading="isLoading" />

      <div class="flex justify-center mt-8">
        <Button
          v-if="visibleProducts.length < filtered.length"
          @click="loadMore"
          variant="primary"
        >
          Muat Lebih Banyak
        </Button>
      </div>
    </section>
  </div>
</template>
