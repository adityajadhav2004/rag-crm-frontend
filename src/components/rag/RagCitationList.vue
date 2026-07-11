<template>
  <div class="citation-list">
    <div v-if="citations.length === 0" class="empty-state text-center p-4">
      <el-icon size="24" class="text-disabled"><Document /></el-icon>
      <p class="text-sm text-secondary mt-2">No sources used yet</p>
    </div>
    
    <div v-else class="sources-container">
      <div 
        v-for="(cit, index) in citations" 
        :key="cit.id"
        class="citation-card"
        @click="$emit('select', cit)"
      >
        <div class="cit-header">
          <span class="cit-number">[{{ index + 1 }}]</span>
          <span class="cit-title" :title="cit.documentTitle">{{ cit.documentTitle }}</span>
          <el-tag size="small" type="info" effect="plain" v-if="cit.relevanceScore">
            {{ Math.round(cit.relevanceScore * 100) }}% match
          </el-tag>
        </div>
        <div class="cit-meta text-xs text-secondary mt-2">
          <span v-if="cit.version">v{{ cit.version }}</span>
          <span v-if="cit.pageNumber"> • p. {{ cit.pageNumber }}</span>
          <span v-if="cit.documentType"> • {{ cit.documentType }}</span>
        </div>
        <p class="cit-excerpt mt-2">{{ truncate(cit.excerpt, 100) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Document } from '@element-plus/icons-vue'
import type { ChatCitation } from '@/types/chat'

defineProps<{
  citations: ChatCitation[]
}>()

defineEmits<{
  (e: 'select', citation: ChatCitation): void
}>()

const truncate = (text: string, length: number) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}
</script>

<style scoped lang="scss">
.citation-list {
  height: 100%;
}

.sources-container {
  display: flex;
  flex-direction: column;
  gap: var(--crm-space-3);
}

.citation-card {
  padding: var(--crm-space-3);
  background: var(--crm-bg-base);
  border: 1px solid var(--crm-border-color);
  border-radius: var(--crm-radius-base);
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;
  
  &:hover {
    border-color: var(--crm-primary);
    background: var(--crm-bg-surface-hover);
  }
}

.cit-header {
  display: flex;
  align-items: center;
  gap: var(--crm-space-2);
}

.cit-number {
  color: var(--crm-primary);
  font-weight: 600;
  font-size: var(--crm-font-size-sm);
}

.cit-title {
  flex: 1;
  font-size: var(--crm-font-size-sm);
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--crm-text-primary);
}

.cit-excerpt {
  font-size: 12px;
  color: var(--crm-text-regular);
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
