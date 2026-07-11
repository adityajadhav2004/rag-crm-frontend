<template>
  <div class="login-view">
    <el-form 
      ref="loginFormRef"
      :model="loginForm"
      :rules="rules"
      label-position="top"
      @submit.prevent="handleLogin"
    >
      <el-form-item label="Email Address" prop="email">
        <el-input 
          v-model="loginForm.email"
          type="email"
          placeholder="name@company.com"
          size="large"
          :prefix-icon="Message"
        />
      </el-form-item>

      <el-form-item label="Password" prop="password">
        <el-input 
          v-model="loginForm.password"
          type="password"
          placeholder="••••••••"
          size="large"
          show-password
          :prefix-icon="Lock"
        />
      </el-form-item>

      <div class="flex justify-between items-center mb-4">
        <el-checkbox v-model="loginForm.remember">Remember me</el-checkbox>
        <a href="#" class="text-sm">Forgot password?</a>
      </div>

      <el-button 
        type="primary"
        class="w-full"
        size="large"
        native-type="submit"
        :loading="isLoading"
      >
        Sign In
      </el-button>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Message, Lock } from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'
import { useAuthStore } from '@/stores/auth.store'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const loginFormRef = ref<FormInstance>()
const isLoading = ref(false)

const loginForm = reactive({
  email: '',
  password: '',
  remember: false
})

const rules = reactive<FormRules>({
  email: [
    { required: true, message: 'Please input email address', trigger: 'blur' },
    { type: 'email', message: 'Please input correct email address', trigger: ['blur', 'change'] }
  ],
  password: [
    { required: true, message: 'Please input password', trigger: 'blur' },
    { min: 6, message: 'Password length should be at least 6 characters', trigger: 'blur' }
  ]
})

const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  await loginFormRef.value.validate(async (valid) => {
    if (valid) {
      isLoading.value = true
      try {
        // MOCK LOGIN: Just load me and redirect
        await authStore.loadMe()
        
        const redirect = route.query.redirect as string || '/'
        router.push(redirect)
      } catch (error) {
        console.error(error)
      } finally {
        isLoading.value = false
      }
    }
  })
}
</script>
