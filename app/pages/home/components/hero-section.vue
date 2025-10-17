<template>
  <section class="relative max-w-7xl mx-auto px-6 mt-10">
    <div class="relative w-full overflow-hidden rounded-2xl shadow-sm group">
      <!-- Hero Image -->
      <motion-div
        initial="{ opacity: 0, y: 30 }"
        animate="{ opacity: 1, y: 0 }"
        transition="{ duration: 0.8, easing: 'ease-out' }"
        class="relative"
      >
        <img
          src="/images/hero-banner.png"
          alt="Hero Banner"
          class="w-full h-[380px] md:h-[480px] object-cover brightness-[0.9]"
        />
        <div
          class="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"
        ></div>
      </motion-div>

      <!-- Text Overlay -->
      <div
        class="absolute inset-0 flex flex-col justify-center md:justify-center md:pl-16 pl-8 text-white z-10"
      >
        <motion-h2
          initial="{ opacity: 0, y: 25 }"
          animate="{ opacity: 1, y: 0 }"
          transition="{ delay: 0.2, duration: 0.8 }"
          class="text-3xl md:text-5xl font-semibold leading-tight drop-shadow"
        >
          Discover Our Fall/Winter 2025 Collection
        </motion-h2>

        <motion-p
          initial="{ opacity: 0, y: 20 }"
          animate="{ opacity: 1, y: 0 }"
          transition="{ delay: 0.4, duration: 0.8 }"
          class="text-sm md:text-base mt-3 text-gray-200 max-w-lg drop-shadow"
        >
          Step into the new season with exclusive styles made for comfort and confidence.
        </motion-p>

        <motion-div
          initial="{ opacity: 0, y: 15 }"
          animate="{ opacity: 1, y: 0 }"
          transition="{ delay: 0.6, duration: 0.8 }"
        >
          <NuxtLink
            to="/category/men"
            class="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 transition text-white text-sm font-medium rounded-full px-6 py-2.5 mt-6 shadow-md"
          >
            Shop Now
            <UIcon name="i-heroicons-arrow-right" size="16" />
          </NuxtLink>
        </motion-div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { motion } from '@vueuse/motion'
</script>
