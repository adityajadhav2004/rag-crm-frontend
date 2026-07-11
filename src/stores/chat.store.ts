import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Conversation, ChatMessage } from '@/types/chat'
import { http } from '@/api/http'

export const useChatStore = defineStore('chat', () => {
  const conversations = ref<Conversation[]>([])
  const activeConversationId = ref<string | null>(null)
  const isStreaming = ref(false)

  async function loadHistory() {
    try {
      // const response = await http.get('/chat/conversations')
      // conversations.value = response.data
      
      // Mock data
      conversations.value = [
        { id: 'c1', title: 'Refund Policy Details', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
      ]
    } catch (e) {
      console.error(e)
    }
  }

  async function createConversation(title: string) {
    // const response = await http.post('/chat/conversations', { title })
    // const newConv = response.data
    const newConv: Conversation = {
      id: `c_${Date.now()}`,
      title,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: []
    }
    conversations.value.unshift(newConv)
    activeConversationId.value = newConv.id
    return newConv
  }

  async function deleteConversation(id: string) {
    // await http.delete(`/chat/conversations/${id}`)
    conversations.value = conversations.value.filter(c => c.id !== id)
    if (activeConversationId.value === id) {
      activeConversationId.value = null
    }
  }

  async function renameConversation(id: string, newTitle: string) {
    // await http.put(`/chat/conversations/${id}`, { title: newTitle })
    const conv = conversations.value.find(c => c.id === id)
    if (conv) {
      conv.title = newTitle
    }
  }

  function setActiveConversation(id: string) {
    activeConversationId.value = id
  }

  async function submitFeedback(messageId: string, isHelpful: boolean, reason?: string, comment?: string) {
    // await http.post(`/chat/feedback`, { messageId, isHelpful, reason, comment })
  }

  return {
    conversations,
    activeConversationId,
    isStreaming,
    loadHistory,
    createConversation,
    deleteConversation,
    renameConversation,
    setActiveConversation,
    submitFeedback
  }
})
