<template>
  <div class="knowledge-base-view p-6">
    <div class="page-header flex justify-between items-center mb-6">
      <div>
        <h1 class="text-xl mb-1">Knowledge Base</h1>
        <p class="text-secondary text-sm">Manage authorized CRM documents and resources</p>
      </div>
      <div class="header-actions">
        <el-button 
          v-if="permissionsStore.can('upload_documents')"
          type="primary" 
          :icon="Upload"
          @click="$router.push('/knowledge-base/upload')"
        >
          Upload Document
        </el-button>
      </div>
    </div>

    <el-card shadow="never" class="table-card">
      <div class="filters-bar flex gap-4 mb-4">
        <el-input 
          v-model="searchQuery" 
          placeholder="Search documents..." 
          :prefix-icon="Search"
          class="w-64"
          clearable
        />
        <el-select v-model="statusFilter" placeholder="Status" clearable class="w-32">
          <el-option label="Ready" value="Ready" />
          <el-option label="Processing" value="Processing" />
          <el-option label="Failed" value="Failed" />
          <el-option label="Draft" value="Draft" />
        </el-select>
        <el-select v-model="deptFilter" placeholder="Department" clearable class="w-40">
          <el-option label="Sales" value="Sales" />
          <el-option label="HR" value="HR" />
          <el-option label="Support" value="Support" />
        </el-select>
        <el-button @click="refreshData">Refresh</el-button>
      </div>

      <el-table 
        :data="documentsStore.documents" 
        style="width: 100%" 
        v-loading="documentsStore.isLoading"
      >
        <el-table-column prop="title" label="Document Title" min-width="250">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span class="font-medium text-primary cursor-pointer hover:underline" @click="viewDetails(row.id)">
                {{ row.title }}
              </span>
              <span class="text-xs text-secondary mt-1">v{{ row.currentVersion?.versionNumber }} • {{ row.type }}</span>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column prop="department" label="Department" width="140" />
        
        <el-table-column prop="accessLevel" label="Access" width="120">
          <template #default="{ row }">
            <el-tag size="small" :type="row.accessLevel === 'public' ? 'success' : 'warning'">
              {{ row.accessLevel }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column prop="status" label="Status" width="120">
          <template #default="{ row }">
            <el-tag size="small" :type="getStatusType(row.status)">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column prop="updatedAt" label="Last Updated" width="160">
          <template #default="{ row }">
            <span class="text-sm">{{ new Date(row.updatedAt).toLocaleDateString() }}</span>
          </template>
        </el-table-column>
        
        <el-table-column label="Actions" width="100" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="viewDetails(row.id)">View</el-button>
          </template>
        </el-table-column>
        
        <template #empty>
          <el-empty description="No documents found" />
        </template>
      </el-table>
      
      <div class="pagination-wrapper mt-4 flex justify-end">
        <el-pagination
          v-model:current-page="currentPage"
          :page-size="10"
          :total="documentsStore.total"
          layout="prev, pager, next"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Upload, Search } from '@element-plus/icons-vue'
import { useDocumentsStore } from '@/stores/documents.store'
import { usePermissionsStore } from '@/stores/permissions.store'

const router = useRouter()
const documentsStore = useDocumentsStore()
const permissionsStore = usePermissionsStore()

const searchQuery = ref('')
const statusFilter = ref('')
const deptFilter = ref('')
const currentPage = ref(1)

const loadData = () => {
  documentsStore.loadDocuments(currentPage.value, 10, {
    q: searchQuery.value,
    status: statusFilter.value,
    department: deptFilter.value
  })
}

const refreshData = () => {
  loadData()
}

const handlePageChange = (page: number) => {
  currentPage.value = page
  loadData()
}

const viewDetails = (id: string) => {
  router.push(`/knowledge-base/${id}`)
}

const getStatusType = (status: string) => {
  switch (status) {
    case 'Ready': return 'success'
    case 'Processing': return 'primary'
    case 'Failed': return 'danger'
    case 'Draft': return 'info'
    default: return 'info'
  }
}

onMounted(() => {
  loadData()
})

// Debounce search in a real app, here we just watch
watch([searchQuery, statusFilter, deptFilter], () => {
  currentPage.value = 1
  loadData()
})
</script>

<style scoped lang="scss">
.knowledge-base-view {
  height: 100%;
  overflow-y: auto;
}

.table-card {
  :deep(.el-card__body) {
    padding: var(--crm-space-6);
  }
}
</style>
