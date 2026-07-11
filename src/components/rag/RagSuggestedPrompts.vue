<template>
  <div class="suggested-prompts">
    <el-button 
      v-for="(prompt, index) in prompts" 
      :key="index"
      class="prompt-btn"
      @click="$emit('select', prompt)"
    >
      {{ prompt }}
    </el-button>
  </div>
</template>

<script setup lang="ts">
const prompts = [
  "Show the lead assignment workflow",
  "What is the refund policy?",
  "Find the invoice approval process",
  "Explain customer onboarding steps",
  "Show the latest sales qualification SOP"
]

defineEmits<{
  (e: 'select', prompt: string): void
}>()
</script>

<style scoped lang="scss">
.suggested-prompts {
  display: flex;
  flex-wrap: wrap;
  gap: var(--crm-space-3);
  justify-content: center;
}

.prompt-btn {
  border-radius: var(--crm-radius-full);
  background: var(--crm-bg-surface);
  border: 1px solid var(--crm-border-color);
  color: var(--crm-text-regular);
  font-weight: 400;
  
  &:hover {
    border-color: var(--crm-primary);
    color: var(--crm-primary);
    background: var(--crm-primary-light);
  }
}
</style>
