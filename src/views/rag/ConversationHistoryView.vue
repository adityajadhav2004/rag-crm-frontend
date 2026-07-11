<template>
  <div class="conversation-history-view p-6 max-w-6xl mx-auto">
    <div class="page-header mb-6">
      <h1 class="text-2xl mb-2">Conversation History</h1>
      <p class="text-secondary text-sm">Review past conversations with the RAG CRM Assistant</p>
    </div>

    <el-card shadow="never">
      <div class="mb-4">
        <el-input
          v-model="searchQuery"
          placeholder="Search past conversations..."
          class="w-64"
          clearable
        />
      </div>

      <el-table :data="chatStore.conversations" style="width: 100%">
        <el-table-column prop="title" label="Conversation Title" min-width="250">
          <template #default="{ row }">
            <span class="font-medium text-primary cursor-pointer hover:underline" @click="openConversation(row.id)">
              {{ row.title }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="Started" width="180">
          <template #default="{ row }">
            {{ new Date(row.createdAt).toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column label="Actions" width="150">
          <template #default="{ row }">
            <el-button link type="primary" @click="openConversation(row.id)">Open</el-button>
            <el-button link type="danger" @click="deleteConversation(row.id)">Delete</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useChatStore } from '@/stores/chat.store'
import { ElMessageBox, ElMessage } from 'element-plus'

const router = useRouter()
const chatStore = useChatStore()
const searchQuery = ref('')

const openConversation = (id: string) => {
  chatStore.setActiveConversation(id)
  router.push('/crm-assistant')
}

const deleteConversation = async (id: string) => {
  try {
    await ElMessageBox.confirm('Are you sure you want to delete this conversation?', 'Warning', {
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      type: 'warning'
    })
    await chatStore.deleteConversation(id)
    ElMessage.success('Conversation deleted')
  } catch {
    // cancelled
  }
}
</script>
