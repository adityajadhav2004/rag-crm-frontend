import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach } from 'vitest'
import { usePermissionsStore } from '../permissions.store'

describe('Permissions Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with empty permissions and roles', () => {
    const store = usePermissionsStore()
    expect(store.userPermissions).toEqual([])
    expect(store.userRoles).toEqual([])
  })

  it('can set permissions', () => {
    const store = usePermissionsStore()
    store.setPermissions(['view_docs'])
    expect(store.userPermissions).toEqual(['view_docs'])
  })

  it('can set roles', () => {
    const store = usePermissionsStore()
    store.setRoles(['admin'])
    expect(store.userRoles).toEqual(['admin'])
  })

  it('correctly checks if user has permission', () => {
    const store = usePermissionsStore()
    store.setPermissions(['edit_docs'])
    expect(store.can('edit_docs')).toBe(true)
    expect(store.can('delete_docs')).toBe(false)
  })

  it('correctly checks if user has any role', () => {
    const store = usePermissionsStore()
    store.setRoles(['manager'])
    expect(store.hasAnyRole(['admin', 'manager'])).toBe(true)
    expect(store.hasAnyRole(['admin'])).toBe(false)
  })

  it('clears permissions correctly', () => {
    const store = usePermissionsStore()
    store.setPermissions(['view'])
    store.setRoles(['user'])
    
    store.clearPermissions()
    
    expect(store.userPermissions).toEqual([])
    expect(store.userRoles).toEqual([])
  })
})
