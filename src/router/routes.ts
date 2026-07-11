import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/crm-assistant'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/LoginView.vue'),
    meta: {
      requiresAuth: false,
      pageTitle: 'Login',
      layout: 'AuthLayout'
    }
  },
  {
    path: '/crm-assistant',
    name: 'CrmAssistant',
    component: () => import('@/views/rag/RagChatView.vue'),
    meta: {
      requiresAuth: true,
      pageTitle: 'CRM Knowledge Assistant',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/crm-assistant/search',
    name: 'SearchExplorer',
    component: () => import('@/views/rag/SearchExplorerView.vue'),
    meta: {
      requiresAuth: true,
      pageTitle: 'Search Explorer',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/crm-assistant/history',
    name: 'ConversationHistory',
    component: () => import('@/views/rag/ConversationHistoryView.vue'),
    meta: {
      requiresAuth: true,
      pageTitle: 'Conversation History',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/crm-assistant/sources',
    name: 'SourcesView',
    component: () => import('@/views/rag/SourcesView.vue'),
    meta: {
      requiresAuth: true,
      pageTitle: 'Sources',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/knowledge-base',
    name: 'KnowledgeBase',
    component: () => import('@/views/documents/KnowledgeBaseView.vue'),
    meta: {
      requiresAuth: true,
      requiredPermissions: ['view_documents'],
      pageTitle: 'Knowledge Base',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/knowledge-base/upload',
    name: 'DocumentUpload',
    component: () => import('@/views/documents/DocumentUploadView.vue'),
    meta: {
      requiresAuth: true,
      requiredPermissions: ['upload_documents'],
      pageTitle: 'Upload Document',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/knowledge-base/:documentId',
    name: 'DocumentDetail',
    component: () => import('@/views/documents/DocumentDetailView.vue'),
    meta: {
      requiresAuth: true,
      requiredPermissions: ['view_documents'],
      pageTitle: 'Document Detail',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/admin/roles-permissions',
    name: 'RolesPermissions',
    component: () => import('@/views/admin/RolesPermissionsView.vue'),
    meta: {
      requiresAuth: true,
      requiredPermissions: ['manage_roles'],
      pageTitle: 'Roles & Permissions',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/admin/audit-logs',
    name: 'AuditLogs',
    component: () => import('@/views/admin/AuditLogsView.vue'),
    meta: {
      requiresAuth: true,
      requiredPermissions: ['view_audit_logs'],
      pageTitle: 'Audit Logs',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/admin/rag-metrics',
    name: 'RagMetrics',
    component: () => import('@/views/admin/RagMetricsView.vue'),
    meta: {
      requiresAuth: true,
      requiredPermissions: ['view_metrics'],
      pageTitle: 'RAG Metrics',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/admin/feedback',
    name: 'FeedbackAnalytics',
    component: () => import('@/views/admin/FeedbackAnalyticsView.vue'),
    meta: {
      requiresAuth: true,
      requiredPermissions: ['view_feedback'],
      pageTitle: 'Feedback Analytics',
      layout: 'DefaultLayout'
    }
  },
  {
    path: '/403',
    name: 'Forbidden',
    component: () => import('@/views/system/ForbiddenView.vue'),
    meta: {
      requiresAuth: false,
      pageTitle: 'Access Denied',
      layout: 'AuthLayout' // Or minimal layout
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/system/NotFoundView.vue'),
    meta: {
      requiresAuth: false,
      pageTitle: 'Page Not Found',
      layout: 'AuthLayout'
    }
  }
]
