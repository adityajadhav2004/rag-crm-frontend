<template>
  <div class="feedback-analytics-view p-6 max-w-6xl mx-auto">
    <div class="page-header mb-6">
      <h1 class="text-2xl mb-2">Feedback Analytics</h1>
      <p class="text-secondary text-sm">User feedback on assistant responses</p>
    </div>

    <el-card shadow="never">
      <el-table :data="mockFeedback" style="width: 100%">
        <el-table-column prop="date" label="Date" width="180" />
        <el-table-column prop="rating" label="Rating" width="120">
          <template #default="{ row }">
            <el-tag :type="row.rating === 'Helpful' ? 'success' : 'danger'">
              <el-icon class="mr-1">
                <Select v-if="row.rating === 'Helpful'" />
                <Close v-else />
              </el-icon>
              {{ row.rating }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="reason" label="Reason" width="150" />
        <el-table-column prop="comment" label="Comment" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Select, Close } from '@element-plus/icons-vue'

const mockFeedback = ref([
  { id: '1', date: new Date().toLocaleDateString(), rating: 'Helpful', reason: '', comment: 'Great answer' },
  { id: '2', date: new Date(Date.now() - 86400000).toLocaleDateString(), rating: 'Not Helpful', reason: 'Inaccurate', comment: 'The policy changed yesterday' }
])
</script>
