import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { SearchFilters, SearchResult } from '@/types/search'
import { http } from '@/api/http'

export const useSearchStore = defineStore('search', () => {
  const query = ref('')
  const filters = ref<SearchFilters>({})
  const results = ref<SearchResult[]>([])
  const total = ref(0)
  const isLoading = ref(false)

  async function executeSearch(page = 1, limit = 20) {
    if (!query.value.trim() && Object.keys(filters.value).length === 0) {
      results.value = []
      total.value = 0
      return
    }
    
    isLoading.value = true
    try {
      // const response = await http.post('/search', { 
      //   query: query.value, 
      //   filters: filters.value, 
      //   page, 
      //   limit 
      // })
      // results.value = response.data.data
      // total.value = response.data.total
      
      // Mock data
      results.value = []
      total.value = 0
    } catch (e) {
      console.error(e)
    } finally {
      isLoading.value = false
    }
  }

  function setQuery(q: string) {
    query.value = q
  }

  function setFilters(f: SearchFilters) {
    filters.value = f
  }

  return {
    query,
    filters,
    results,
    total,
    isLoading,
    executeSearch,
    setQuery,
    setFilters
  }
})
