<template>
  <div class="chat-composer">
    <div v-if="disabled" class="streaming-overlay">
      <el-button @click="$emit('cancel')" type="danger" plain size="small">
        Stop Generating
      </el-button>
    </div>
    
    <div class="composer-inner" :class="{ 'is-disabled': disabled }">
      <el-input
        v-model="text"
        type="textarea"
        :autosize="{ minRows: 1, maxRows: 5 }"
        placeholder="Ask a question about CRM documents..."
        @keydown.enter.prevent="handleEnter"
        :disabled="disabled"
        resize="none"
        class="custom-textarea"
      />
      
      <div class="composer-actions">
        <span class="char-count" :class="{ 'is-near-limit': text.length > 3000 }">
          {{ text.length }} / 4000
        </span>
        <el-button 
          type="primary" 
          :icon="Position" 
          circle
          :disabled="!canSend"
          @click="send"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Position } from '@element-plus/icons-vue'

const props = defineProps<{
  disabled: boolean
}>()

const emit = defineEmits<{
  (e: 'send', text: string): void
  (e: 'cancel'): void
}>()

const text = ref('')

const canSend = computed(() => {
  return text.value.trim().length > 0 && !props.disabled && text.value.length <= 4000
})

const handleEnter = (e: KeyboardEvent) => {
  if (e.shiftKey) {
    // Let it insert a new line naturally
    return
  }
  send()
}

const send = () => {
  if (canSend.value) {
    emit('send', text.value.trim())
    text.value = ''
  }
}
</script>

<style scoped lang="scss">
.chat-composer {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.streaming-overlay {
  position: absolute;
  top: -40px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  z-index: 5;
}

.composer-inner {
  display: flex;
  align-items: flex-end;
  background: var(--crm-bg-surface);
  border: 1px solid var(--crm-border-color);
  border-radius: var(--crm-radius-lg);
  padding: 8px 12px;
  box-shadow: var(--crm-shadow-sm);
  transition: border-color 0.2s, box-shadow 0.2s;
  
  &:focus-within {
    border-color: var(--crm-primary);
    box-shadow: 0 0 0 2px var(--crm-primary-light);
  }
  
  &.is-disabled {
    background: var(--crm-bg-base);
    opacity: 0.8;
  }
}

.custom-textarea {
  flex: 1;
  :deep(.el-textarea__inner) {
    border: none;
    box-shadow: none !important;
    background: transparent;
    padding: 0;
    line-height: 1.5;
    font-size: var(--crm-font-size-base);
    min-height: 24px !important;
    
    &::-webkit-scrollbar {
      width: 4px;
    }
    &::-webkit-scrollbar-thumb {
      background: var(--crm-border-color);
      border-radius: 4px;
    }
  }
}

.composer-actions {
  display: flex;
  align-items: center;
  gap: var(--crm-space-3);
  margin-left: var(--crm-space-2);
  margin-bottom: 2px; // Align with single-line text visually
}

.char-count {
  font-size: 11px;
  color: var(--crm-text-disabled);
  
  &.is-near-limit {
    color: var(--crm-warning);
  }
}
</style>
