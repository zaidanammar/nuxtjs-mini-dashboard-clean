<template>
  <footer class="bg-neutral-900 text-gray-100 mt-16">
    <div
      class="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row justify-between items-center text-sm"
    >
      <p class="mb-3 md:mb-0">© {{ year }} Orange Store. All rights reserved.</p>

      <div class="flex gap-6">
        <NuxtLink to="/privacy" class="hover:text-orange-500 transition"> Privacy Policy </NuxtLink>
        <NuxtLink to="/terms" class="hover:text-orange-500 transition"> Terms of Service </NuxtLink>
        <NuxtLink to="/contact" class="hover:text-orange-500 transition"> Contact Us </NuxtLink>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>
