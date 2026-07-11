<template>
  <div class="roles-permissions-view p-6 max-w-6xl mx-auto">
    <div class="page-header mb-6">
      <h1 class="text-2xl mb-2">Roles & Permissions</h1>
      <p class="text-secondary text-sm">Manage user access across the RAG CRM application</p>
    </div>

    <el-card shadow="never">
      <el-tabs>
        <el-tab-pane label="Roles" name="roles">
          <div class="mb-4 flex justify-end">
            <el-button type="primary">Create Role</el-button>
          </div>
          
          <el-table :data="mockRoles" style="width: 100%">
            <el-table-column prop="name" label="Role Name" width="200" />
            <el-table-column prop="description" label="Description" />
            <el-table-column label="Permissions" width="300">
              <template #default="{ row }">
                <el-tag 
                  v-for="perm in row.permissions.slice(0, 3)" 
                  :key="perm" 
                  size="small" 
                  class="mr-1 mb-1"
                >
                  {{ perm }}
                </el-tag>
                <el-tag v-if="row.permissions.length > 3" size="small" type="info">
                  +{{ row.permissions.length - 3 }} more
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="Actions" width="150">
              <template #default>
                <el-button link type="primary">Edit</el-button>
                <el-button link type="danger">Delete</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        
        <el-tab-pane label="Users" name="users">
          <div class="p-8 text-center text-secondary">
            User assignment view goes here
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const mockRoles = ref([
  { id: '1', name: 'Admin', description: 'Full access to all settings and documents', permissions: ['view_documents', 'upload_documents', 'manage_roles', 'view_metrics', 'view_audit_logs'] },
  { id: '2', name: 'Knowledge Manager', description: 'Can manage all documents', permissions: ['view_documents', 'upload_documents', 'edit_documents'] },
  { id: '3', name: 'Standard User', description: 'Can chat and view public documents', permissions: ['chat', 'view_documents'] }
])
</script>
