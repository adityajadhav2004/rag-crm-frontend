<template>
  <div class="audit-logs-view p-6 max-w-6xl mx-auto">
    <div class="page-header mb-6">
      <h1 class="text-2xl mb-2">Audit Logs</h1>
      <p class="text-secondary text-sm">Security and access events</p>
    </div>

    <el-card shadow="never">
      <div class="filters flex gap-4 mb-4">
        <el-input placeholder="Search logs..." class="w-64" />
        <el-select placeholder="Action Type" class="w-40">
          <el-option label="Document Upload" value="upload" />
          <el-option label="Document View" value="view" />
          <el-option label="Login" value="login" />
        </el-select>
        <el-date-picker type="daterange" range-separator="To" start-placeholder="Start date" end-placeholder="End date" />
      </div>

      <el-table :data="mockLogs" style="width: 100%">
        <el-table-column prop="timestamp" label="Timestamp" width="180">
          <template #default="{ row }">
            {{ new Date(row.timestamp).toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="actor" label="User" width="150" />
        <el-table-column prop="action" label="Action" width="150">
          <template #default="{ row }">
            <el-tag size="small">{{ row.action }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="resource" label="Resource" />
        <el-table-column prop="status" label="Status" width="100">
          <template #default="{ row }">
            <el-tag size="small" :type="row.status === 'Success' ? 'success' : 'danger'">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="mt-4 flex justify-end">
        <el-pagination layout="prev, pager, next" :total="50" />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const mockLogs = ref([
  { id: '1', timestamp: new Date().toISOString(), actor: 'user@example.com', action: 'Document Upload', resource: 'Employee Handbook', status: 'Success' },
  { id: '2', timestamp: new Date(Date.now() - 3600000).toISOString(), actor: 'user@example.com', action: 'Login', resource: 'System', status: 'Success' }
])
</script>
