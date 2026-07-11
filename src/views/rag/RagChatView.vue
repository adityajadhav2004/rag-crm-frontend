<template>
  <div class="rag-chat-view">
    <!-- Left Panel: Conversation List -->
    <aside class="sidebar" v-if="!uiStore.isMobile || showSidebarOnMobile">
      <div class="sidebar-header">
        <el-button type="primary" class="w-full" @click="startNewConversation">
          New Conversation
        </el-button>
      </div>
      <div class="sidebar-content">
        <RagConversationList 
          :conversations="chatStore.conversations"
          :active-id="chatStore.activeConversationId"
          @select="chatStore.setActiveConversation"
        />
      </div>
    </aside>

    <!-- Center: Active Chat Area -->
    <main class="chat-main">
      <div class="chat-messages" ref="messagesContainer">
        <div v-if="!chatStore.activeConversationId" class="empty-state">
          <h2>How can I help you today?</h2>
          <RagSuggestedPrompts @select="sendPrompt" />
        </div>
        
        <template v-else>
          <RagChatMessage 
            v-for="msg in activeMessages" 
            :key="msg.id" 
            :message="msg" 
            @citation-click="openCitation"
          />
          <RagStreamingState 
            v-if="isStreaming" 
            :text="currentText" 
            :citations="currentCitations"
            @citation-click="openCitation"
          />
        </template>
      </div>
      
      <div class="chat-input-area">
        <RagChatComposer 
          :disabled="isStreaming" 
          @send="sendMessage" 
          @cancel="cancelStream"
        />
      </div>
    </main>

    <!-- Right Panel (Desktop only): Evidence/Sources -->
    <aside class="evidence-panel" v-if="showEvidencePanel">
      <div class="evidence-header">
        <h3>Sources Used</h3>
      </div>
      <div class="evidence-content">
        <RagCitationList :citations="allCurrentCitations" @select="openCitation" />
      </div>
    </aside>
    
    <RagCitationDialog 
      v-model="citationDialogVisible" 
      :citation="selectedCitation" 
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { useUiStore } from '@/stores/ui.store'
import { useChatStore } from '@/stores/chat.store'
import { useChatStream } from '@/composables/useChatStream'
import type { ChatCitation } from '@/types/chat'

// Components
import RagConversationList from '@/components/rag/RagConversationList.vue'
import RagSuggestedPrompts from '@/components/rag/RagSuggestedPrompts.vue'
import RagChatMessage from '@/components/rag/RagChatMessage.vue'
import RagChatComposer from '@/components/rag/RagChatComposer.vue'
import RagStreamingState from '@/components/rag/RagStreamingState.vue'
import RagCitationList from '@/components/rag/RagCitationList.vue'
import RagCitationDialog from '@/components/rag/RagCitationDialog.vue'

const uiStore = useUiStore()
const chatStore = useChatStore()
const { isStreaming, currentText, currentCitations, startStream, cancelStream } = useChatStream()

const showSidebarOnMobile = ref(false)
const showEvidencePanel = computed(() => !uiStore.isMobile && !uiStore.isTablet)

const messagesContainer = ref<HTMLElement | null>(null)
const citationDialogVisible = ref(false)
const selectedCitation = ref<ChatCitation | null>(null)

const activeMessages = computed(() => {
  const conv = chatStore.conversations.find(c => c.id === chatStore.activeConversationId)
  return conv?.messages || []
})

const allCurrentCitations = computed(() => {
  // Aggregate all citations from messages
  const citations = new Map<string, ChatCitation>()
  activeMessages.value.forEach(msg => {
    msg.citations?.forEach(c => citations.set(c.id, c))
  })
  currentCitations.value.forEach(c => citations.set(c.id, c))
  return Array.from(citations.values())
})

const scrollToBottom = async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const startNewConversation = () => {
  chatStore.activeConversationId = null
}

const sendPrompt = (prompt: string) => {
  sendMessage(prompt)
}

const sendMessage = async (text: string) => {
  if (!chatStore.activeConversationId) {
    await chatStore.createConversation('New Conversation')
  }
  
  const conv = chatStore.conversations.find(c => c.id === chatStore.activeConversationId)
  if (!conv) return

  // Add user message
  conv.messages = conv.messages || []
  conv.messages.push({
    id: `m_${Date.now()}`,
    role: 'user',
    content: text,
    timestamp: new Date().toISOString()
  })
  
  scrollToBottom()

  // Start stream
  await startStream('/api/v1/chat/stream', { text, conversationId: conv.id }, 
    () => { scrollToBottom() },
    (completedMsg) => {
      conv.messages!.push(completedMsg)
      scrollToBottom()
    }
  )
}

const openCitation = (citation: ChatCitation) => {
  selectedCitation.value = citation
  citationDialogVisible.value = true
}
</script>

<style scoped lang="scss">
.rag-chat-view {
  display: flex;
  height: 100%;
  overflow: hidden;
}

.sidebar {
  width: 280px;
  background: var(--crm-bg-surface);
  border-right: 1px solid var(--crm-border-color);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.sidebar-header {
  padding: var(--crm-space-4);
  border-bottom: 1px solid var(--crm-border-color-light);
}

.sidebar-content {
  flex: 1;
  overflow-y: auto;
}

.chat-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--crm-bg-base);
  min-width: 0;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: var(--crm-space-6);
  display: flex;
  flex-direction: column;
  gap: var(--crm-space-6);
}

.empty-state {
  margin: auto;
  text-align: center;
  max-width: 600px;
  
  h2 {
    font-size: var(--crm-font-size-xl);
    color: var(--crm-text-primary);
    margin-bottom: var(--crm-space-8);
  }
}

.chat-input-area {
  padding: var(--crm-space-4) var(--crm-space-6);
  background: var(--crm-bg-base);
  border-top: 1px solid transparent; // visual separation if needed
}

.evidence-panel {
  width: 320px;
  background: var(--crm-bg-surface);
  border-left: 1px solid var(--crm-border-color);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.evidence-header {
  padding: var(--crm-space-4);
  border-bottom: 1px solid var(--crm-border-color-light);
  h3 {
    margin: 0;
    font-size: var(--crm-font-size-base);
  }
}

.evidence-content {
  flex: 1;
  overflow-y: auto;
  padding: var(--crm-space-4);
}
</style>
