import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePermissionsStore = defineStore('permissions', () => {
  const userPermissions = ref<string[]>([])
  const userRoles = ref<string[]>([])

  function setPermissions(permissions: string[]) {
    userPermissions.value = permissions
  }

  function setRoles(roles: string[]) {
    userRoles.value = roles
  }

  function can(permissionCode: string): boolean {
    return userPermissions.value.includes(permissionCode)
  }

  function hasAnyRole(roleCodes: string[]): boolean {
    return roleCodes.some(role => userRoles.value.includes(role))
  }

  function clearPermissions() {
    userPermissions.value = []
    userRoles.value = []
  }

  return {
    userPermissions,
    userRoles,
    setPermissions,
    setRoles,
    can,
    hasAnyRole,
    clearPermissions
  }
})
