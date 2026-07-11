<template>
  <component :is="layout">
    <router-view />
  </component>
</template>

<script setup lang="ts">
import { computed, onMounted, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const route = useRoute()
const authStore = useAuthStore()

// Async load layouts
const layouts: Record<string, any> = {
  DefaultLayout: defineAsyncComponent(() => import('@/layouts/DefaultLayout.vue')),
  AuthLayout: defineAsyncComponent(() => import('@/layouts/AuthLayout.vue')),
}

const layout = computed(() => {
  const layoutName = (route.meta.layout as string) || 'DefaultLayout'
  return layouts[layoutName]
})

onMounted(() => {
  authStore.loadMe()
})
</script>

<style>
/* Global App styles if needed */
</style>
