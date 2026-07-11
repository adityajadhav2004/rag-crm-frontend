<template>
  <div class="message-wrapper is-assistant">
    <div class="message-inner">
      <div class="message-header">
        <div class="avatar bg-primary text-white is-streaming-avatar">
          <el-icon class="is-loading"><Loading /></el-icon>
        </div>
        <div class="meta">
          <span class="name">Preparing grounded response...</span>
        </div>
      </div>
      
      <div class="message-content">
        <p>{{ text }}<span class="cursor"></span></p>
      </div>

      <div class="message-footer" v-if="citations.length > 0">
        <div class="citations-inline">
          <el-button 
            v-for="(cit, index) in citations" 
            :key="cit.id"
            size="small"
            class="citation-btn"
            @click="$emit('citation-click', cit)"
          >
            [{{ index + 1 }}] {{ cit.documentTitle }}
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Loading } from '@element-plus/icons-vue'
import type { ChatCitation } from '@/types/chat'

defineProps<{
  text: string
  citations: ChatCitation[]
}>()

defineEmits<{
  (e: 'citation-click', citation: ChatCitation): void
}>()
</script>

<style scoped lang="scss">
.message-wrapper {
  display: flex;
  margin-bottom: var(--crm-space-4);
  justify-content: flex-start;
}

.message-inner {
  background: var(--crm-bg-surface);
  border: 1px solid var(--crm-primary-light); // highlight while streaming
  border-radius: var(--crm-radius-lg);
  border-top-left-radius: 4px;
  padding: var(--crm-space-4);
  max-width: 90%;
  box-shadow: 0 0 0 2px var(--crm-primary-light);
}

.message-header {
  display: flex;
  align-items: center;
  gap: var(--crm-space-3);
  margin-bottom: var(--crm-space-3);
  
  .avatar {
    width: 24px;
    height: 24px;
    border-radius: var(--crm-radius-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--crm-primary);
    color: white;
  }
  
  .name {
    font-weight: 600;
    font-size: var(--crm-font-size-sm);
    color: var(--crm-text-secondary);
  }
}

.message-content {
  line-height: 1.6;
  font-size: var(--crm-font-size-base);
  color: var(--crm-text-primary);
}

.cursor {
  display: inline-block;
  width: 4px;
  height: 1em;
  background-color: var(--crm-primary);
  margin-left: 2px;
  vertical-align: middle;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.message-footer {
  margin-top: var(--crm-space-4);
  padding-top: var(--crm-space-3);
  border-top: 1px solid var(--crm-border-color-light);
}
.citations-inline {
  display: flex;
  flex-wrap: wrap;
  gap: var(--crm-space-2);
}
.citation-btn {
  font-size: 11px;
  border-radius: var(--crm-radius-full);
}
</style>
