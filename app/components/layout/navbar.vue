<template>
  <header
    class="sticky top-0 z-50 bg-white/80 backdrop-blur-md transition-shadow duration-300"
    :class="{ 'shadow-sm': scrolled }"
  >
    <nav class="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
      <!-- Left: Logo + Menu -->
      <div class="flex items-center gap-10">
        <NuxtLink to="/" class="text-orange-500 font-semibold text-lg whitespace-nowrap">
          Orange Store
        </NuxtLink>

        <!-- Desktop Menu -->
        <ul class="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <li
            v-for="item in menuItems"
            :key="item.label"
            @click="onCategorySelect(item)"
          >
            <NuxtLink
              :to="item.path"
              class="hover:text-orange-500 transition"
              :class="{ 'text-orange-500 font-medium': filter.category === item.category }"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Right: Search -->
      <div class="relative hidden sm:block">
          <UInput
            v-model="query"
            @input="onSearch"
            @keyup.enter="onSearch.flush()" 
            type="search"
            icon="i-lucide-search"
            placeholder="Cari di Orange Store"
            size="lg"
            class="w-64"
            />
      </div>

      <!-- Mobile Menu Button -->
      <button class="md:hidden ml-4 text-gray-600" @click="toggleMobile" aria-label="Toggle menu">
        <UIcon v-if="!mobileOpen" name="i-heroicons-bars-3" size="22" class="text-gray-600" />
        <UIcon v-else name="i-heroicons-x-mark" size="22" class="text-gray-600" />
      </button>
    </nav>

    <!-- Mobile Navigation -->
    <transition name="slide-fade">
      <div
        v-if="mobileOpen"
        class="md:hidden bg-white shadow-md border-t flex flex-col gap-3 px-6 py-3 text-sm text-gray-700"
      >
        <NuxtLink
          v-for="item in menuItems"
          :key="item.label"
          :to="item.path"
          @click="() => onCategorySelect(item, true)"
          class="hover:text-orange-500"
        >
          {{ item.label }}
        </NuxtLink>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useFilterStore } from '~/stores/filters'
import { useRouter } from 'vue-router'
import { debounce } from 'lodash-es'

const router = useRouter()
const mobileOpen = ref(false)
const scrolled = ref(false)
const filter = useFilterStore()

const query = ref('')

const onSearch = debounce(() => {
  const q = query.value.trim()

  if (!q) {
    if (router.currentRoute.value.query.q) {
      router.push({ path: '/home' }) 
    }
    return
  }

  router.push(`/home/search?q=${encodeURIComponent(q)}`)
}, 400)

const menuItems = [
  { label: 'Men', path: '/category/men', category: "men's clothing" },
  { label: 'Women', path: '/category/women', category: "women's clothing" },
  { label: 'Jewelry', path: '/category/jewelery', category: 'jewelery' },
  { label: 'Electronic', path: '/category/electronics', category: 'electronics' },
]

const toggleMobile = () => (mobileOpen.value = !mobileOpen.value)

const onCategorySelect = (item: { path: string; category: string }, closeMenu = false) => {
  filter.setCategory(item.category)
  router.push(item.path)
  if (closeMenu) mobileOpen.value = false
}

const onScroll = () => (scrolled.value = window.scrollY > 10)

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.25s ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
