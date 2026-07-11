import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Document, DocumentStatus } from '@/types/documents'
import { http } from '@/api/http'

export const useDocumentsStore = defineStore('documents', () => {
  const documents = ref<Document[]>([])
  const selectedDocument = ref<Document | null>(null)
  const total = ref(0)
  const isLoading = ref(false)

  async function loadDocuments(page = 1, limit = 10, filters = {}) {
    isLoading.value = true
    try {
      // const response = await http.get('/documents', { params: { page, limit, ...filters } })
      // documents.value = response.data.data
      // total.value = response.data.total
      
      // Mock data
      documents.value = [
        {
          id: 'd1',
          title: 'Employee Handbook 2026',
          type: 'PDF',
          department: 'HR',
          ownerId: 'u1',
          ownerName: 'Admin User',
          accessLevel: 'internal',
          language: 'en',
          status: 'Ready' as DocumentStatus,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          currentVersion: {
            id: 'v1',
            versionNumber: 1,
            filename: 'handbook.pdf',
            uploadedAt: new Date().toISOString(),
            uploadedBy: 'u1'
          },
          tags: ['hr', 'policy']
        }
      ]
      total.value = 1
    } catch (e) {
      console.error(e)
    } finally {
      isLoading.value = false
    }
  }

  async function loadDocument(id: string) {
    isLoading.value = true
    try {
      // const response = await http.get(`/documents/${id}`)
      // selectedDocument.value = response.data
    } catch (e) {
      console.error(e)
    } finally {
      isLoading.value = false
    }
  }

  return {
    documents,
    selectedDocument,
    total,
    isLoading,
    loadDocuments,
    loadDocument
  }
})
