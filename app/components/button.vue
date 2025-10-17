<template>
  <UButton
    :class="[
      'px-4 py-2 rounded-full transition text-sm',
      variant === 'primary'
        ? 'bg-orange-500 text-white hover:bg-orange-600'
        : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
    ]"
  >
    <slot />
  </UButton>
</template>

<script setup lang="ts">
defineProps<{ variant?: 'primary' | 'secondary' }>()
</script>
