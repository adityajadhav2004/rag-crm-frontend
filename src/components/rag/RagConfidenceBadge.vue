<template>
  <el-tag :type="tagType" size="small" effect="light" class="confidence-badge">
    Confidence: <span class="capitalize">{{ level }}</span>
  </el-tag>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Confidence } from '@/types/chat'

const props = defineProps<{
  level: Confidence
}>()

const tagType = computed(() => {
  switch (props.level) {
    case 'high': return 'success'
    case 'medium': return 'info'
    case 'low': return 'warning'
    case 'insufficient': return 'info'
    default: return 'info'
  }
})
</script>

<style scoped>
.confidence-badge {
  border-radius: var(--crm-radius-sm);
  font-weight: 500;
}
.capitalize {
  text-transform: capitalize;
}
</style>
