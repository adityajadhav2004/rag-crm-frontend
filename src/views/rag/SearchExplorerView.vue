<template>
  <div class="search-explorer-view p-6 max-w-6xl mx-auto flex flex-col h-full">
    <div class="search-header mb-6">
      <h1 class="text-2xl text-center mb-6">Explore Knowledge Base</h1>
      <div class="search-bar">
        <el-input
          v-model="searchQuery"
          placeholder="Search across all authorized CRM documents..."
          size="large"
          class="main-search-input"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
          <template #append>
            <el-button type="primary" @click="handleSearch">Search</el-button>
          </template>
        </el-input>
      </div>
    </div>

    <div class="search-layout flex gap-6 flex-1 min-h-0">
      <!-- Filters Panel -->
      <aside class="filters-panel">
        <div class="filter-header mb-4 flex justify-between items-center">
          <h3 class="text-sm font-semibold m-0">Filters</h3>
          <el-button link type="primary" size="small" @click="clearFilters">Clear All</el-button>
        </div>
        
        <el-form label-position="top">
          <el-form-item label="Department">
            <el-select v-model="filters.department" multiple placeholder="Select">
              <el-option label="Sales" value="Sales" />
              <el-option label="HR" value="HR" />
              <el-option label="Support" value="Support" />
            </el-select>
          </el-form-item>
          
          <el-form-item label="Document Type">
            <el-select v-model="filters.documentType" multiple placeholder="Select">
              <el-option label="Policy" value="Policy" />
              <el-option label="SOP" value="SOP" />
              <el-option label="Contract" value="Contract" />
            </el-select>
          </el-form-item>
        </el-form>
      </aside>

      <!-- Results Area -->
      <main class="results-area flex-1 overflow-y-auto">
        <div v-if="searchStore.isLoading" class="p-8 text-center">
          <el-skeleton :rows="5" animated />
        </div>
        
        <div v-else-if="!hasSearched" class="empty-state">
          <el-icon size="48" class="text-disabled mb-4"><Search /></el-icon>
          <p class="text-secondary text-base">Enter a query to search CRM documents.</p>
        </div>

        <div v-else-if="searchStore.results.length === 0" class="empty-state">
          <el-icon size="48" class="text-disabled mb-4"><Warning /></el-icon>
          <p class="text-secondary text-base">No results found for "{{ searchStore.query }}".</p>
        </div>

        <div v-else class="results-list">
          <div class="mb-4 text-sm text-secondary">
            Found {{ searchStore.total }} results
          </div>
          
          <div v-for="result in searchStore.results" :key="result.id" class="result-card">
            <div class="result-header">
              <a href="#" class="result-title">{{ result.documentTitle }}</a>
              <el-tag size="small" type="success" effect="plain" v-if="result.relevanceScore">
                {{ Math.round(result.relevanceScore * 100) }}% Match
              </el-tag>
            </div>
            
            <div class="result-meta mt-1">
              <span v-if="result.sectionTitle">Section: {{ result.sectionTitle }} • </span>
              <span>v{{ result.version }}</span>
              <span v-if="result.pageNumber"> • Page {{ result.pageNumber }}</span>
            </div>
            
            <p class="result-excerpt mt-3">{{ result.excerpt }}</p>
            
            <div class="result-actions mt-3">
              <el-button link type="primary" size="small" @click="viewDocument(result.documentId)">
                View Document
              </el-button>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Search, Warning } from '@element-plus/icons-vue'
import { useSearchStore } from '@/stores/search.store'
import type { SearchFilters } from '@/types/search'

const router = useRouter()
const searchStore = useSearchStore()

const searchQuery = ref(searchStore.query)
const filters = ref<SearchFilters>({ ...searchStore.filters })
const hasSearched = ref(false)

const handleSearch = async () => {
  if (!searchQuery.value.trim()) return
  
  hasSearched.value = true
  searchStore.setQuery(searchQuery.value)
  searchStore.setFilters(filters.value)
  
  // Mock data population just to show UI state
  searchStore.isLoading = true
  setTimeout(() => {
    searchStore.results = [
      {
        id: 'r1',
        documentId: 'd1',
        documentTitle: 'Refund Policy',
        version: 1,
        excerpt: 'Refunds can be issued within 30 days of purchase with a valid receipt. Contact support for exceptions.',
        filename: 'refund_policy.pdf',
        relevanceScore: 0.95,
        documentStatus: 'Ready'
      }
    ]
    searchStore.total = 1
    searchStore.isLoading = false
  }, 800)
}

const clearFilters = () => {
  filters.value = {}
  if (hasSearched.value) {
    handleSearch()
  }
}

const viewDocument = (id: string) => {
  router.push(`/knowledge-base/${id}`)
}
</script>

<style scoped lang="scss">
.search-explorer-view {
  display: flex;
  flex-direction: column;
}

.search-bar {
  max-width: 720px;
  margin: 0 auto;
}

.main-search-input {
  :deep(.el-input-group__append) {
    background-color: var(--crm-primary);
    color: white;
    border-color: var(--crm-primary);
    
    .el-button {
      border: none;
      &:hover { color: white; opacity: 0.9; }
    }
  }
}

.filters-panel {
  width: 240px;
  background: var(--crm-bg-surface);
  border: 1px solid var(--crm-border-color);
  border-radius: var(--crm-radius-lg);
  padding: var(--crm-space-4);
  flex-shrink: 0;
  
  :deep(.el-form-item__label) {
    font-size: 12px;
    font-weight: 600;
    padding-bottom: 4px;
    line-height: 1.2;
  }
}

.results-area {
  background: transparent;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: var(--crm-space-8);
}

.results-list {
  display: flex;
  flex-direction: column;
  gap: var(--crm-space-4);
}

.result-card {
  background: var(--crm-bg-surface);
  border: 1px solid var(--crm-border-color);
  border-radius: var(--crm-radius-lg);
  padding: var(--crm-space-4) var(--crm-space-6);
  transition: box-shadow 0.2s;
  
  &:hover {
    box-shadow: var(--crm-shadow-sm);
  }
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.result-title {
  font-size: var(--crm-font-size-md);
  font-weight: 500;
  color: var(--crm-primary);
  text-decoration: none;
  
  &:hover { text-decoration: underline; }
}

.result-meta {
  font-size: 12px;
  color: var(--crm-text-secondary);
}

.result-excerpt {
  font-size: var(--crm-font-size-sm);
  line-height: 1.5;
  color: var(--crm-text-regular);
  background: var(--crm-bg-base);
  padding: var(--crm-space-3);
  border-left: 3px solid var(--crm-primary-light);
  border-radius: 0 var(--crm-radius-sm) var(--crm-radius-sm) 0;
}
</style>
