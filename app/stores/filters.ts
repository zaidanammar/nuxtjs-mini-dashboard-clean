import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFilterStore = defineStore('filters', () => {
  const search = ref('')
  const category = ref('All')

  function setSearch(value: string) {
    search.value = value
  }

  function setCategory(value: string) {
    category.value = value
  }

  return {
    search,
    category,
    setSearch,
    setCategory,
  }
})
