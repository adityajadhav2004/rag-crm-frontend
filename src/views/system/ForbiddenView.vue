<template>
  <div class="text-center p-12">
    <h1 class="text-4xl text-danger font-bold mb-4">403</h1>
    <p class="text-xl text-secondary mb-8">Access Denied: You do not have permission to view this page.</p>
    <el-button type="primary" @click="$router.push('/')">Return to Dashboard</el-button>
  </div>
</template>
