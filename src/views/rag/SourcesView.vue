<template>
  <div class="sources-view p-6 max-w-6xl mx-auto">
    <div class="page-header mb-6">
      <h1 class="text-2xl mb-2">Sources Explorer</h1>
      <p class="text-secondary text-sm">Review citations and grounded references utilized by the CRM Assistant</p>
    </div>

    <el-card shadow="never">
      <el-table :data="mockSources" style="width: 100%">
        <el-table-column prop="title" label="Source Name" min-width="250" />
        <el-table-column prop="type" label="Type" width="120" />
        <el-table-column prop="version" label="Version" width="100">
          <template #default="{ row }">v{{ row.version }}</template>
        </el-table-column>
        <el-table-column prop="relevance" label="Match Strength" width="140">
          <template #default="{ row }">
            <el-progress :percentage="row.relevance" :color="customColors" />
          </template>
        </el-table-column>
        <el-table-column label="Actions" width="120">
          <template #default="{ row }">
            <el-button link type="primary" @click="viewDoc(row.documentId)">View Document</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const mockSources = ref([
  { id: 's1', documentId: 'd1', title: 'Refund Policy & SLA Guidelines', type: 'Policy', version: 1, relevance: 95 },
  { id: 's2', documentId: 'd1', title: 'Sales Qualification Playbook', type: 'SOP', version: 2, relevance: 88 }
])

const customColors = [
  { color: '#f56c6c', percentage: 20 },
  { color: '#e6a23c', percentage: 40 },
  { color: '#5cb87a', percentage: 60 },
  { color: '#1989fa', percentage: 80 },
  { color: '#6f7ad3', percentage: 100 }
]

const viewDoc = (id: string) => {
  router.push(`/knowledge-base/${id}`)
}
</script>
