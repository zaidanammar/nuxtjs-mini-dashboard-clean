<template>
  <header
    class="sticky top-0 z-50 bg-white/80 backdrop-blur-md transition-shadow duration-300"
    :class="{ 'shadow-sm': scrolled }"
  >
    <nav class="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
      <div class="flex items-center gap-10">
        <NuxtLink to="/" class="text-orange-500 font-semibold text-lg whitespace-nowrap">
          Orange Store
        </NuxtLink>

        <ul class="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <li>
            <NuxtLink to="/category/men" class="hover:text-orange-500 transition">Men</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/category/women" class="hover:text-orange-500 transition">Women</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/category/jewelery" class="hover:text-orange-500 transition"
              >Jewelry</NuxtLink
            >
          </li>
          <li>
            <NuxtLink to="/category/electronics" class="hover:text-orange-500 transition"
              >Electronic</NuxtLink
            >
          </li>
        </ul>
      </div>

      <!-- Right: Search -->
      <div class="relative hidden sm:block">
        <UIcon
          name="i-heroicons-magnifying-glass-20-solid"
          class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size="16"
        />
        <input
          v-model="query"
          @keyup.enter="search"
          type="search"
          placeholder="Cari di Orange Store"
          class="w-52 lg:w-64 border border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-sm bg-white/90 focus:ring-2 focus:ring-orange-200 focus:outline-none"
        />
      </div>

      <button class="md:hidden ml-4 text-gray-600" @click="toggleMobile" aria-label="Toggle menu">
        <UIcon v-if="!mobileOpen" name="i-heroicons-bars-3" size="22" class="text-gray-600" />
        <UIcon v-else name="i-heroicons-x-mark" size="22" class="text-gray-600" />
      </button>
    </nav>

    <transition name="slide-fade">
      <div
        v-if="mobileOpen"
        class="md:hidden bg-white shadow-md border-t flex flex-col gap-3 px-6 py-3 text-sm text-gray-700"
      >
        <NuxtLink
          v-for="item in menuItems"
          :key="item.label"
          :to="item.path"
          @click="closeMobile"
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
import { useRouter } from 'vue-router'

const router = useRouter()
const query = ref('')
const mobileOpen = ref(false)
const scrolled = ref(false)

const menuItems = [
  { label: 'Men', path: '/category/men' },
  { label: 'Women', path: '/category/women' },
  { label: 'Jewelry', path: '/category/jewelery' },
  { label: 'Electronic', path: '/category/electronics' },
]

const toggleMobile = () => (mobileOpen.value = !mobileOpen.value)
const closeMobile = () => (mobileOpen.value = false)

const search = () => {
  const q = query.value.trim()
  if (!q) return
  router.push(`/search?q=${encodeURIComponent(q)}`)
  query.value = ''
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
