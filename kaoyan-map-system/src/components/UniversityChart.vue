<template>
  <div class="chart-container">
    <h3>📊 高校分布统计</h3>
    <div ref="chartRef" class="chart"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, onBeforeUnmount } from 'vue';
import * as echarts from 'echarts';
import { useUniversityStore } from '@/stores/university';
import type { University } from '@/data/universities';

const chartRef = ref<HTMLElement | null>(null);
const store = useUniversityStore();

let chart: echarts.ECharts | null = null;

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;
  
  chart = echarts.init(chartRef.value);
  updateChart();
};

// 更新图表数据
const updateChart = () => {
  if (!chart) return;
  
  // 按省份统计高校数量
  const provinceCount: Record<string, number> = {};
  store.filteredUniversities.forEach((uni: University) => {
    const province = uni.location.split('省')[0] || uni.location.split('市')[0];
    provinceCount[province] = (provinceCount[province] || 0) + 1;
  });
  
  const provinces = Object.keys(provinceCount);
  const counts = Object.values(provinceCount);
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: provinces,
      axisLabel: {
        rotate: 45,
        interval: 0
      }
    },
    yAxis: {
      type: 'value',
      name: '高校数量'
    },
    series: [
      {
        name: '高校数量',
        type: 'bar',
        data: counts,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#667eea' },
            { offset: 1, color: '#764ba2' }
          ])
        },
        emphasis: {
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#764ba2' },
              { offset: 1, color: '#667eea' }
            ])
          }
        }
      }
    ]
  };
  
  chart.setOption(option);
};

// 监听数据变化
watch(() => store.filteredUniversities, () => {
  updateChart();
}, { deep: true });

// 窗口大小变化时重新渲染
const handleResize = () => {
  chart?.resize();
};

onMounted(() => {
  initChart();
  window.addEventListener('resize', handleResize);
});

// 组件卸载时清理
onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
  chart?.dispose();
});
</script>

<style scoped>
.chart-container {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.chart-container h3 {
  margin: 0 0 16px 0;
  color: #2c3e50;
  font-size: 18px;
}

.chart {
  width: 100%;
  height: 300px;
}
</style>
