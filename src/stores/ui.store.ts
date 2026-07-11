import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const isMobile = ref(false)
  const isTablet = ref(false)
  
  function setResponsiveState(mobile: boolean, tablet: boolean) {
    isMobile.value = mobile
    isTablet.value = tablet
  }

  return {
    isMobile,
    isTablet,
    setResponsiveState
  }
})
