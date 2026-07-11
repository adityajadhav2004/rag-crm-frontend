<template>
  <el-dialog
    v-model="visible"
    :title="citation?.documentTitle || 'Source Details'"
    width="600px"
    class="citation-dialog"
    destroy-on-close
  >
    <div v-if="citation" class="citation-details">
      <div class="meta-grid">
        <div class="meta-item">
          <label>Type</label>
          <span>{{ citation.documentType || 'Document' }}</span>
        </div>
        <div class="meta-item">
          <label>Version</label>
          <span>v{{ citation.version }}</span>
        </div>
        <div class="meta-item" v-if="citation.pageNumber">
          <label>Page</label>
          <span>{{ citation.pageNumber }}</span>
        </div>
        <div class="meta-item" v-if="citation.sectionTitle">
          <label>Section</label>
          <span>{{ citation.sectionTitle }}</span>
        </div>
        <div class="meta-item">
          <label>Match Score</label>
          <el-tag size="small" type="success" effect="plain">{{ Math.round(citation.relevanceScore * 100) }}%</el-tag>
        </div>
      </div>
      
      <div class="excerpt-box">
        <label>Authorized Excerpt</label>
        <p>{{ citation.excerpt }}</p>
      </div>
    </div>
    
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="visible = false">Close</el-button>
        <el-button 
          type="primary" 
          v-if="permissionsStore.can('view_documents')"
          @click="openDocument"
        >
          Open Full Document
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePermissionsStore } from '@/stores/permissions.store'
import type { ChatCitation } from '@/types/chat'

const props = defineProps<{
  modelValue: boolean
  citation: ChatCitation | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', val: boolean): void
}>()

const router = useRouter()
const permissionsStore = usePermissionsStore()

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const openDocument = () => {
  if (props.citation?.documentId) {
    visible.value = false
    router.push(`/knowledge-base/${props.citation.documentId}`)
  }
}
</script>

<style scoped lang="scss">
.citation-details {
  display: flex;
  flex-direction: column;
  gap: var(--crm-space-6);
}

.meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: var(--crm-space-4);
  background: var(--crm-bg-base);
  padding: var(--crm-space-4);
  border-radius: var(--crm-radius-base);
  border: 1px solid var(--crm-border-color-light);
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  
  label {
    font-size: 11px;
    color: var(--crm-text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  
  span {
    font-size: var(--crm-font-size-sm);
    color: var(--crm-text-primary);
    font-weight: 500;
  }
}

.excerpt-box {
  label {
    display: block;
    font-size: var(--crm-font-size-sm);
    font-weight: 600;
    color: var(--crm-text-primary);
    margin-bottom: var(--crm-space-2);
  }
  
  p {
    margin: 0;
    padding: var(--crm-space-4);
    background: var(--crm-primary-light);
    border-radius: var(--crm-radius-base);
    font-size: var(--crm-font-size-base);
    line-height: 1.6;
    color: var(--crm-text-regular);
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--crm-space-3);
}
</style>
