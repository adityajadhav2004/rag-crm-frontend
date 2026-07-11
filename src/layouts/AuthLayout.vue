<template>
  <div class="auth-layout">
    <div class="auth-container">
      <div class="auth-box el-card">
        <div class="auth-header text-center">
          <h2>RAG CRM</h2>
          <p class="text-secondary text-sm">Secure Knowledge Assistant</p>
        </div>
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.auth-layout {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--crm-bg-base);
}

.auth-container {
  width: 100%;
  max-width: 420px;
  padding: var(--crm-space-4);
}

.auth-box {
  background: var(--crm-bg-surface);
  padding: var(--crm-space-8) var(--crm-space-6);
  border-radius: var(--crm-radius-lg);
  box-shadow: var(--crm-shadow-lg);
  border: 1px solid var(--crm-border-color);
}

.auth-header {
  margin-bottom: var(--crm-space-6);
  h2 {
    margin: 0;
    font-size: var(--crm-font-size-xl);
    color: var(--crm-primary);
  }
  p {
    margin: var(--crm-space-2) 0 0;
  }
}
</style>
