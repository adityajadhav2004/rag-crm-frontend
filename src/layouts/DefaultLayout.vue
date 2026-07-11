<template>
  <div class="default-layout">
    <header class="app-header">
      <div class="header-logo">
        <span class="logo-text">RAG CRM</span>
      </div>
      <nav class="header-nav">
        <router-link to="/crm-assistant" class="nav-link" active-class="is-active">Assistant</router-link>
        <router-link to="/knowledge-base" class="nav-link" active-class="is-active" v-if="permissionsStore.can('view_documents')">Knowledge Base</router-link>
        
        <el-dropdown v-if="isAdmin">
          <span class="nav-link">
            Admin <el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="$router.push('/admin/roles-permissions')">Roles & Permissions</el-dropdown-item>
              <el-dropdown-item @click="$router.push('/admin/audit-logs')">Audit Logs</el-dropdown-item>
              <el-dropdown-item @click="$router.push('/admin/rag-metrics')">RAG Metrics</el-dropdown-item>
              <el-dropdown-item @click="$router.push('/admin/feedback')">Feedback</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </nav>
      <div class="header-user">
        <el-dropdown placement="bottom-end">
          <div class="user-avatar">
            {{ userInitials }}
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item class="user-info-item">
                <div class="font-medium">{{ authStore.user?.firstName }} {{ authStore.user?.lastName }}</div>
                <div class="text-sm text-secondary">{{ authStore.user?.email }}</div>
                <div class="text-xs text-secondary mt-1">Tenant: {{ authStore.tenant?.name }}</div>
              </el-dropdown-item>
              <el-dropdown-item divided @click="authStore.logout()">Logout</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </header>

    <main class="app-main">
      <slot></slot>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowDown } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth.store'
import { usePermissionsStore } from '@/stores/permissions.store'

const authStore = useAuthStore()
const permissionsStore = usePermissionsStore()

const userInitials = computed(() => {
  const first = authStore.user?.firstName?.charAt(0) || ''
  const last = authStore.user?.lastName?.charAt(0) || ''
  return (first + last).toUpperCase() || 'U'
})

const isAdmin = computed(() => {
  return permissionsStore.hasAnyRole(['admin', 'superadmin']) || permissionsStore.can('manage_roles')
})
</script>

<style scoped lang="scss">
.default-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.app-header {
  height: 60px;
  background: var(--crm-bg-surface);
  border-bottom: 1px solid var(--crm-border-color);
  display: flex;
  align-items: center;
  padding: 0 var(--crm-space-6);
  flex-shrink: 0;
  z-index: 10;
}

.header-logo {
  font-size: var(--crm-font-size-lg);
  font-weight: 700;
  color: var(--crm-primary);
  margin-right: var(--crm-space-8);
}

.header-nav {
  display: flex;
  gap: var(--crm-space-6);
  flex: 1;

  .nav-link {
    color: var(--crm-text-secondary);
    font-size: var(--crm-font-size-sm);
    font-weight: 500;
    text-decoration: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
    height: 60px; /* full header height for underline effect */
    border-bottom: 2px solid transparent;
    transition: color 0.2s, border-color 0.2s;

    &:hover, &.is-active {
      color: var(--crm-primary);
    }
    
    &.is-active {
      border-bottom-color: var(--crm-primary);
    }
  }
}

.header-user {
  margin-left: auto;
}

.user-avatar {
  width: 32px;
  height: 32px;
  background: var(--crm-primary-light);
  color: var(--crm-primary);
  border-radius: var(--crm-radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: var(--crm-font-size-sm);
  cursor: pointer;
}

.user-info-item {
  pointer-events: none;
  padding: 8px 16px;
}

.app-main {
  flex: 1;
  overflow: hidden;
  background: var(--crm-bg-base);
  position: relative;
}
</style>
