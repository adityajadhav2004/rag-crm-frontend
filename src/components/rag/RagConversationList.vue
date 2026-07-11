<template>
  <div class="conversation-list">
    <div v-if="conversations.length === 0" class="p-4 text-center text-sm text-secondary">
      No conversations yet
    </div>
    <ul v-else class="conv-list">
      <li 
        v-for="conv in conversations" 
        :key="conv.id"
        class="conv-item"
        :class="{ 'is-active': activeId === conv.id }"
        @click="$emit('select', conv.id)"
      >
        <el-icon class="mr-2"><ChatSquare /></el-icon>
        <span class="conv-title">{{ conv.title }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ChatSquare } from '@element-plus/icons-vue'
import type { Conversation } from '@/types/chat'

defineProps<{
  conversations: Conversation[]
  activeId: string | null
}>()

defineEmits<{
  (e: 'select', id: string): void
}>()
</script>

<style scoped lang="scss">
.conv-list {
  list-style: none;
  padding: var(--crm-space-2);
  margin: 0;
}

.conv-item {
  display: flex;
  align-items: center;
  padding: 8px var(--crm-space-3);
  margin-bottom: 4px;
  border-radius: var(--crm-radius-sm);
  cursor: pointer;
  color: var(--crm-text-regular);
  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background: var(--crm-bg-surface-hover);
  }

  &.is-active {
    background: var(--crm-primary-light);
    color: var(--crm-primary);
    font-weight: 500;
  }
}

.conv-title {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: var(--crm-font-size-sm);
}
</style>
