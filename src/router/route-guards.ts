import type { Router } from 'vue-router'
// import { useAuthStore } from '@/stores/auth.store'
// import { usePermissionsStore } from '@/stores/permissions.store'

export function setupRouteGuards(router: Router) {
  router.beforeEach(async (to) => {
    // const authStore = useAuthStore()
    // const permissionsStore = usePermissionsStore()

    // Assuming we have these in our store later
    const isAuthenticated = true // authStore.isAuthenticated

    if (to.meta.requiresAuth && !isAuthenticated) {
      return { name: 'Login', query: { redirect: to.fullPath } }
    }
    
    if (to.meta.requiresAuth && to.meta.requiredPermissions) {
      const requiredPerms = to.meta.requiredPermissions as string[]
      // Replace with real check
      const hasPermission = requiredPerms.every(() => true)
      
      if (!hasPermission) {
        return { name: 'Forbidden' }
      }
    }
    
    return true
  })

  router.afterEach((to) => {
    const defaultTitle = 'RAG CRM'
    document.title = (to.meta.pageTitle as string) || defaultTitle
  })
}
