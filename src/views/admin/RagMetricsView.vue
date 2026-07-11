<template>
  <div class="rag-metrics-view p-6 max-w-6xl mx-auto">
    <div class="page-header mb-6">
      <h1 class="text-2xl mb-2">RAG Metrics</h1>
      <p class="text-secondary text-sm">System performance and analytics</p>
    </div>

    <el-row :gutter="24">
      <el-col :span="8">
        <el-card shadow="never" class="mb-6 text-center">
          <div class="text-3xl font-bold text-primary mb-2">92%</div>
          <div class="text-sm text-secondary">Answer Success Rate</div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="never" class="mb-6 text-center">
          <div class="text-3xl font-bold text-primary mb-2">1.2s</div>
          <div class="text-sm text-secondary">Avg Response Time</div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="never" class="mb-6 text-center">
          <div class="text-3xl font-bold text-primary mb-2">4,892</div>
          <div class="text-sm text-secondary">Total Queries (30d)</div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="mb-6">
      <template #header>
        <div class="font-semibold">Query Volume (Last 7 Days)</div>
      </template>
      <div style="height: 300px; width: 100%;">
        <v-chart class="chart" :option="option" autoresize />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent, LegendComponent])

const option = ref({
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: [150, 230, 224, 218, 135, 147, 260],
      type: 'line',
      smooth: true,
      itemStyle: { color: '#2563eb' }
    }
  ]
})
</script>
