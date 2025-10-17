<script setup lang="ts">
import { ref, computed } from 'vue'
import { useHead } from '#imports'
import { useFilterStore } from '~/stores/filters'
import { useGetProductList } from '~/services/product-services/get-list'
import HeroSection from './components/hero-section.vue'
import ProductList from '~/components/shared/product-list/index.vue'

const store = useFilterStore()
const { data: products, isLoading } = useGetProductList()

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
  return list
})

useHead({
  title: 'Orange Store | Modern Product Dashboard',
  meta: [
    {
      name: 'description',
      content:
        'Browse trending products, electronics, jewelry, and more at Orange Store — built for an elegant shopping experience.',
    },
    { property: 'og:title', content: 'Orange Store' },
    { property: 'og:description', content: 'Discover the latest deals and products.' },
    { property: 'og:type', content: 'website' },
  ],
})
</script>

<template>
  <div>
    <HeroSection />

    <section id="product-list" class="max-w-7xl mx-auto px-6 mt-12 mb-16 space-y-10">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4 pb-4">
        <h2 class="text-xl font-semibold text-gray-800">
          {{ store.category === 'All' ? 'All Products' : store.category }}
        </h2>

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

      <ProductList
        :products="filtered || []"
        :is-loading="isLoading"
        :page-size="8"
      />
    </section>
  </div>
</template>
