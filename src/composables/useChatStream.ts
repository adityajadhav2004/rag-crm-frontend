import { ref } from 'vue'
import type { ChatMessage, ChatCitation } from '@/types/chat'
import { ElMessage } from 'element-plus'

// Using native EventSource for SSE or fetch for streaming responses
export function useChatStream() {
  const isStreaming = ref(false)
  const currentText = ref('')
  const currentCitations = ref<ChatCitation[]>([])
  const abortController = ref<AbortController | null>(null)

  const startStream = async (url: string, payload: any, onDelta: (text: string) => void, onComplete: (msg: ChatMessage) => void) => {
    isStreaming.value = true
    currentText.value = ''
    currentCitations.value = []
    
    abortController.value = new AbortController()

    try {
      // Mocking stream behavior for now
      // Real implementation would use fetch with getReader() to parse SSE format
      let responseText = "Based on the CRM documents, the refund policy states that refunds can be issued within 30 days of purchase. "
      
      let index = 0
      
      const interval = setInterval(() => {
        if (index < responseText.length) {
          currentText.value += responseText.charAt(index)
          onDelta(currentText.value)
          index++
        } else {
          clearInterval(interval)
          isStreaming.value = false
          
          currentCitations.value = [
            {
              id: 'c1',
              documentId: 'd1',
              documentTitle: 'Refund Policy',
              documentType: 'Policy',
              version: 1,
              excerpt: 'Refunds can be issued within 30 days of purchase with a valid receipt.',
              filename: 'refund_policy.pdf',
              relevanceScore: 0.95
            }
          ]
          
          const completedMessage: ChatMessage = {
            id: `m_${Date.now()}`,
            role: 'assistant',
            content: currentText.value,
            timestamp: new Date().toISOString(),
            confidence: 'high',
            citations: currentCitations.value
          }
          
          onComplete(completedMessage)
        }
      }, 30) // 30ms per char

      // Store interval so we can abort it if needed (mock specific)
      // abortController.value.signal.addEventListener('abort', () => { clearInterval(interval) })

    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log('Stream aborted')
      } else {
        ElMessage.error('Failed to generate response. Please try again.')
      }
      isStreaming.value = false
    }
  }

  const cancelStream = () => {
    if (abortController.value) {
      abortController.value.abort()
      abortController.value = null
    }
    isStreaming.value = false
  }

  return {
    isStreaming,
    currentText,
    currentCitations,
    startStream,
    cancelStream
  }
}
