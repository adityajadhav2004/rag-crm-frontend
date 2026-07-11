import axios from 'axios'
import type { AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios'
// import { useAuthStore } from '@/stores/auth.store'
import type { ApiError } from '@/types/api'
import { ElMessage } from 'element-plus'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1'

export const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  withCredentials: true // For http-only cookies if supported
})

// Request Interceptor
http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  // We can attach short-lived access token here if not using cookies exclusively
  // const authStore = useAuthStore()
  // if (authStore.accessToken) {
  //   config.headers.Authorization = `Bearer ${authStore.accessToken}`
  // }
  return config
}, (error) => {
  return Promise.reject(error)
})

// Response Interceptor
http.interceptors.response.use((response: AxiosResponse) => {
  return response
}, async (error: AxiosError<ApiError>) => {
  const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

  // Handle 401 Refresh flow
  if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
    originalRequest._retry = true
    try {
      // Attempt refresh
      // const authStore = useAuthStore()
      // await authStore.refreshToken()
      // return http(originalRequest)
    } catch (refreshError) {
      // Logout on refresh failure
      // const authStore = useAuthStore()
      // authStore.logout()
      return Promise.reject(refreshError)
    }
  }

  // Generic Error handling
  if (error.response) {
    const status = error.response.status
    const data = error.response.data

    if (status === 403) {
      ElMessage.error(data?.message || 'Access Denied: You do not have permission for this action.')
    } else if (status === 422) {
      ElMessage.warning(data?.message || 'Validation Error: Please check your input.')
    } else if (status === 429) {
      ElMessage.warning('Rate Limit Exceeded: Please try again later.')
    } else if (status >= 500) {
      ElMessage.error('Server Error: An unexpected issue occurred.')
    }
  } else {
    ElMessage.error('Network Error: Unable to connect to the server.')
  }

  return Promise.reject(error)
})
