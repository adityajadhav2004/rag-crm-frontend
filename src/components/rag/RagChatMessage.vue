<template>
  <div class="message-wrapper" :class="`is-${message.role}`">
    <div class="message-inner">
      <div class="message-header" v-if="message.role === 'assistant'">
        <div class="avatar bg-primary text-white">
          <el-icon><Monitor /></el-icon>
        </div>
        <div class="meta">
          <span class="name">CRM Assistant</span>
        </div>
      </div>
      
      <div class="message-content">
        <p>{{ message.content }}</p>
      </div>
      
      <div class="message-footer" v-if="message.role === 'assistant'">
        <div class="citations-inline" v-if="message.citations && message.citations.length > 0">
          <el-button 
            v-for="(cit, index) in message.citations" 
            :key="cit.id"
            size="small"
            class="citation-btn"
            @click="$emit('citation-click', cit)"
          >
            [{{ index + 1 }}] {{ cit.documentTitle }}
          </el-button>
        </div>
        
        <div class="actions">
          <RagConfidenceBadge v-if="message.confidence" :level="message.confidence" />
          
          <div class="feedback-tools">
            <el-tooltip content="Helpful" placement="top">
              <el-button text size="small" :icon="Select" circle />
            </el-tooltip>
            <el-tooltip content="Not Helpful" placement="top">
              <el-button text size="small" :icon="Close" circle />
            </el-tooltip>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Monitor, Select, Close } from '@element-plus/icons-vue'
import type { ChatMessage, ChatCitation } from '@/types/chat'
import RagConfidenceBadge from './RagConfidenceBadge.vue'

defineProps<{
  message: ChatMessage
}>()

defineEmits<{
  (e: 'citation-click', citation: ChatCitation): void
}>()
</script>

<style scoped lang="scss">
.message-wrapper {
  display: flex;
  margin-bottom: var(--crm-space-4);
  
  &.is-user {
    justify-content: flex-end;
    
    .message-inner {
      background: var(--crm-primary-light);
      border-radius: var(--crm-radius-lg);
      border-top-right-radius: 4px;
      padding: var(--crm-space-3) var(--crm-space-4);
      max-width: 80%;
    }
  }
  
  &.is-assistant {
    justify-content: flex-start;
    
    .message-inner {
      background: var(--crm-bg-surface);
      border: 1px solid var(--crm-border-color);
      border-radius: var(--crm-radius-lg);
      border-top-left-radius: 4px;
      padding: var(--crm-space-4);
      max-width: 90%;
      box-shadow: var(--crm-shadow-sm);
    }
  }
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
  }
}

.message-content {
  line-height: 1.6;
  font-size: var(--crm-font-size-base);
  color: var(--crm-text-primary);
  
  p {
    margin: 0 0 var(--crm-space-2);
    &:last-child { margin-bottom: 0; }
  }
}

.message-footer {
  margin-top: var(--crm-space-4);
  padding-top: var(--crm-space-3);
  border-top: 1px solid var(--crm-border-color-light);
  display: flex;
  flex-direction: column;
  gap: var(--crm-space-3);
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

.actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.feedback-tools {
  display: flex;
  gap: var(--crm-space-2);
  
  .el-button {
    color: var(--crm-text-disabled);
    &:hover { color: var(--crm-primary); }
  }
}
</style>
