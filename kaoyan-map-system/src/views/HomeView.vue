<template>
  <div class="home-container">
    <header class="header">
      <h1>🎓 考研高校地图系统</h1>
      <p class="subtitle">探索全国高校，规划考研之路</p>
    </header>
    
    <div class="content">
      <div class="sidebar">
        <SubjectFilter />
        <UniversityChart />
      </div>
      
      <div class="main-map">
        <UniversityMap />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SubjectFilter from '@/components/SubjectFilter.vue';
import UniversityMap from '@/components/UniversityMap.vue';
import UniversityChart from '@/components/UniversityChart.vue';
import { useUniversityStore } from '@/stores/university';
import { universities as universityData } from '@/data/universities';
import { onMounted } from 'vue';

const store = useUniversityStore();

onMounted(() => {
  // 初始化高校数据
  store.setUniversities(universityData);
});
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 24px 40px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.header h1 {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
}

.subtitle {
  margin: 8px 0 0 0;
  opacity: 0.9;
  font-size: 14px;
}

.content {
  display: flex;
  gap: 20px;
  padding: 20px;
  height: calc(100vh - 120px);
}

.sidebar {
  width: 400px;
  flex-shrink: 0;
  overflow-y: auto;
}

.main-map {
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

@media (max-width: 1200px) {
  .content {
    flex-direction: column;
    height: auto;
  }
  
  .sidebar {
    width: 100%;
  }
  
  .main-map {
    height: 600px;
  }
}
</style>
