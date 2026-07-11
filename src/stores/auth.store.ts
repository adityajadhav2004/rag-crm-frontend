import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { AuthenticatedUser, Tenant } from '@/types/auth'
import { usePermissionsStore } from './permissions.store'
import { http } from '@/api/http'
import router from '@/router'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthenticatedUser | null>(null)
  const tenant = ref<Tenant | null>(null)
  const isLoading = ref(true)
  
  const isAuthenticated = computed(() => user.value !== null)

  async function loadMe() {
    isLoading.value = true
    try {
      // Mock API call for now. In reality, call /api/v1/auth/me
      // const response = await http.get('/auth/me')
      // user.value = response.data.user
      // tenant.value = response.data.tenant
      
      // MOCK DATA for layout testing:
      user.value = {
        id: 'u1',
        email: 'user@example.com',
        firstName: 'John',
        lastName: 'Doe',
        tenantId: 't1',
        roles: ['user']
      }
      tenant.value = { id: 't1', name: 'Acme Corp' }
      
      const permissionsStore = usePermissionsStore()
      permissionsStore.setRoles(user.value.roles)
      permissionsStore.setPermissions(['view_documents', 'upload_documents', 'view_metrics']) // Mock permissions
      
    } catch (e) {
      user.value = null
      tenant.value = null
    } finally {
      isLoading.value = false
    }
  }

  async function logout() {
    try {
      // await http.post('/auth/logout')
    } catch (e) {
      console.error('Logout failed', e)
    } finally {
      user.value = null
      tenant.value = null
      const permissionsStore = usePermissionsStore()
      permissionsStore.clearPermissions()
      router.push('/login')
    }
  }

  return {
    user,
    tenant,
    isLoading,
    isAuthenticated,
    loadMe,
    logout
  }
})
