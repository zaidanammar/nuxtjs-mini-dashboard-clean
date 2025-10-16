<template>
  <input
    v-model="model"
    :placeholder="placeholder"
    class="border rounded-md px-3 py-1.5 text-sm w-full focus:ring-2 focus:ring-orange-200 outline-none"
    @keyup.enter="$emit('enter')"
  />
</template>

<script setup lang="ts">
const model = defineModel<string>()
defineProps<{ placeholder?: string }>()
defineEmits(['enter'])
</script>
