<template>
  <div class="document-upload-view p-6 max-w-4xl mx-auto">
    <div class="page-header mb-6">
      <el-button link @click="$router.back()" class="mb-2">
        <el-icon class="mr-1"><Back /></el-icon> Back to Knowledge Base
      </el-button>
      <h1 class="text-xl">Upload Document</h1>
    </div>

    <el-card shadow="never">
      <el-form 
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
      >
        <div class="upload-area mb-6">
          <el-upload
            class="upload-dragger"
            drag
            action="#"
            :auto-upload="false"
            :on-change="handleFileChange"
            :limit="1"
            accept=".pdf,.doc,.docx,.txt,.md"
          >
            <el-icon class="el-icon--upload"><upload-filled /></el-icon>
            <div class="el-upload__text">
              Drop file here or <em>click to upload</em>
            </div>
            <template #tip>
              <div class="el-upload__tip">
                Supported formats: PDF, DOCX, TXT, MD. Max size: 50MB.
              </div>
            </template>
          </el-upload>
        </div>

        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="Document Title" prop="title">
              <el-input v-model="form.title" placeholder="E.g., Employee Handbook 2026" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Department" prop="department">
              <el-select v-model="form.department" class="w-full">
                <el-option label="General" value="General" />
                <el-option label="HR" value="HR" />
                <el-option label="Sales" value="Sales" />
                <el-option label="Support" value="Support" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="Access Level" prop="accessLevel">
              <el-select v-model="form.accessLevel" class="w-full">
                <el-option label="Public (All Users)" value="public" />
                <el-option label="Internal (Department Only)" value="internal" />
                <el-option label="Restricted (Specific Roles)" value="restricted" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Language" prop="language">
              <el-select v-model="form.language" class="w-full">
                <el-option label="English" value="en" />
                <el-option label="Spanish" value="es" />
                <el-option label="French" value="fr" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <div class="form-actions mt-6 flex justify-end gap-3">
          <el-button @click="$router.back()">Cancel</el-button>
          <el-button type="primary" :loading="isSubmitting" @click="submitUpload">
            Upload & Process
          </el-button>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { Back, UploadFilled } from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref<FormInstance>()
const isSubmitting = ref(false)
const selectedFile = ref<File | null>(null)

const form = reactive({
  title: '',
  department: 'General',
  accessLevel: 'internal',
  language: 'en'
})

const rules = reactive<FormRules>({
  title: [{ required: true, message: 'Title is required', trigger: 'blur' }],
  department: [{ required: true, message: 'Department is required', trigger: 'change' }],
  accessLevel: [{ required: true, message: 'Access Level is required', trigger: 'change' }]
})

const handleFileChange = (uploadFile: any) => {
  selectedFile.value = uploadFile.raw
  if (!form.title) {
    // Auto-fill title from filename if empty
    const name = uploadFile.raw.name
    form.title = name.substring(0, name.lastIndexOf('.')) || name
  }
}

const submitUpload = async () => {
  if (!formRef.value) return
  
  if (!selectedFile.value) {
    ElMessage.warning('Please select a file to upload')
    return
  }

  await formRef.value.validate(async (valid) => {
    if (valid) {
      isSubmitting.value = true
      try {
        // Mock upload delay
        await new Promise(resolve => setTimeout(resolve, 1500))
        ElMessage.success('Document uploaded successfully. Processing started.')
        router.push('/knowledge-base')
      } catch (e) {
        ElMessage.error('Upload failed')
      } finally {
        isSubmitting.value = false
      }
    }
  })
}
</script>

<style scoped>
.upload-dragger {
  width: 100%;
}
</style>
