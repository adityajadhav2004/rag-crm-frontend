<template>
  <div class="document-detail-view p-6 max-w-5xl mx-auto">
    <div class="page-header mb-6">
      <el-button link @click="$router.push('/knowledge-base')" class="mb-2">
        <el-icon class="mr-1"><Back /></el-icon> Back to Knowledge Base
      </el-button>
      
      <div class="flex justify-between items-start mt-2">
        <div>
          <h1 class="text-2xl mb-2">{{ doc?.title || 'Loading...' }}</h1>
          <div class="flex gap-2 items-center">
            <el-tag :type="statusType">{{ doc?.status || 'Unknown' }}</el-tag>
            <span class="text-sm text-secondary">v{{ doc?.currentVersion?.versionNumber }}</span>
            <span class="text-sm text-secondary">•</span>
            <span class="text-sm text-secondary">{{ doc?.type }}</span>
          </div>
        </div>
        
        <div class="actions flex gap-2">
          <el-button @click="reindex" :disabled="doc?.status === 'Processing'">Reindex</el-button>
          <el-button type="primary" @click="uploadNewVersion">Upload New Version</el-button>
        </div>
      </div>
    </div>

    <div v-if="documentsStore.isLoading" class="py-12 text-center">
      <el-icon class="is-loading" :size="32"><Loading /></el-icon>
    </div>

    <template v-else-if="doc">
      <el-row :gutter="24">
        <!-- Main Content -->
        <el-col :span="16">
          <el-card shadow="never" class="mb-6">
            <template #header>
              <div class="font-semibold">Metadata</div>
            </template>
            <el-descriptions :column="2" border>
              <el-descriptions-item label="Department">{{ doc.department }}</el-descriptions-item>
              <el-descriptions-item label="Language">{{ doc.language }}</el-descriptions-item>
              <el-descriptions-item label="Owner">{{ doc.ownerName }}</el-descriptions-item>
              <el-descriptions-item label="Created At">{{ new Date(doc.createdAt).toLocaleString() }}</el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card shadow="never" v-if="doc.status === 'Failed'" class="border-danger mb-6">
            <el-alert
              title="Processing Failed"
              type="error"
              :description="doc.failureReason || 'An unknown error occurred during document processing.'"
              show-icon
              :closable="false"
            />
          </el-card>

          <el-card shadow="never">
            <template #header>
              <div class="font-semibold">Version History</div>
            </template>
            <el-timeline>
              <el-timeline-item
                v-for="version in doc.versions || [doc.currentVersion]"
                :key="version.id"
                :timestamp="new Date(version.uploadedAt).toLocaleString()"
                :type="version.id === doc.currentVersion.id ? 'primary' : 'info'"
              >
                <div class="font-medium">Version {{ version.versionNumber }}</div>
                <div class="text-sm text-secondary">{{ version.filename }} • Uploaded by {{ version.uploadedBy }}</div>
              </el-timeline-item>
            </el-timeline>
          </el-card>
        </el-col>

        <!-- Sidebar -->
        <el-col :span="8">
          <el-card shadow="never" class="mb-6">
            <template #header>
              <div class="font-semibold">Access Control</div>
            </template>
            <div class="mb-4">
              <label class="text-xs text-secondary uppercase tracking-wider block mb-1">Base Level</label>
              <el-tag size="small" :type="doc.accessLevel === 'public' ? 'success' : 'warning'">
                {{ doc.accessLevel }}
              </el-tag>
            </div>
            
            <div v-if="doc.accessRules && doc.accessRules.length > 0">
              <label class="text-xs text-secondary uppercase tracking-wider block mb-2">Specific Rules</label>
              <div class="flex flex-col gap-2">
                <div v-for="rule in doc.accessRules" :key="rule.id" class="text-sm flex items-center gap-2">
                  <el-icon><User /></el-icon> {{ rule.targetName }} ({{ rule.type }})
                </div>
              </div>
            </div>
          </el-card>
          
          <el-card shadow="never">
            <template #header>
              <div class="font-semibold">Vector Index Stats</div>
            </template>
            <div class="stats-grid">
              <div class="stat-item">
                <div class="stat-value">124</div>
                <div class="stat-label">Chunks</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">v2</div>
                <div class="stat-label">Model</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Back, Loading, User } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useDocumentsStore } from '@/stores/documents.store'

const route = useRoute()
const router = useRouter()
const documentsStore = useDocumentsStore()

const documentId = computed(() => route.params.documentId as string)

// Mock fetching the document from the store since loadDocument is mocked to do nothing right now
const doc = computed(() => {
  return documentsStore.documents.find(d => d.id === documentId.value) || documentsStore.documents[0]
})

const statusType = computed(() => {
  switch (doc.value?.status) {
    case 'Ready': return 'success'
    case 'Processing': return 'primary'
    case 'Failed': return 'danger'
    default: return 'info'
  }
})

const reindex = async () => {
  try {
    await ElMessageBox.confirm(
      'Are you sure you want to reindex this document? This will regenerate embeddings.',
      'Warning',
      {
        confirmButtonText: 'Reindex',
        cancelButtonText: 'Cancel',
        type: 'warning',
      }
    )
    ElMessage.success('Reindexing started')
  } catch {
    // cancelled
  }
}

const uploadNewVersion = () => {
  router.push('/knowledge-base/upload')
}

onMounted(() => {
  if (documentId.value) {
    documentsStore.loadDocument(documentId.value)
  }
})
</script>

<style scoped lang="scss">
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--crm-space-4);
}

.stat-item {
  background: var(--crm-bg-base);
  padding: var(--crm-space-3);
  border-radius: var(--crm-radius-sm);
  text-align: center;
}

.stat-value {
  font-size: var(--crm-font-size-lg);
  font-weight: 600;
  color: var(--crm-primary);
}

.stat-label {
  font-size: var(--crm-font-size-sm);
  color: var(--crm-text-secondary);
  margin-top: 4px;
}
</style>
