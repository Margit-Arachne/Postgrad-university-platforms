<template>
  <div class="filter-container">
    <h3>📚 筛选科目</h3>
    <div class="filter-options">
      <button
        :class="['filter-btn', { active: store.selectedSubject === '' }]"
        @click="store.setSubject('')"
      >
        全部
      </button>
      <button
        v-for="subject in store.allSubjects"
        :key="subject"
        :class="['filter-btn', { active: store.selectedSubject === subject }]"
        @click="store.setSubject(subject)"
      >
        {{ subject }}
      </button>
    </div>
    
    <div class="statistics">
      <div class="stat-item">
        <span class="label">高校总数:</span>
        <span class="value">{{ store.universities.length }}</span>
      </div>
      <div class="stat-item">
        <span class="label">筛选结果:</span>
        <span class="value highlight">{{ store.filteredUniversities.length }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useUniversityStore } from '@/stores/university';

const store = useUniversityStore();
</script>

<style scoped>
.filter-container {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.filter-container h3 {
  margin: 0 0 16px 0;
  color: #2c3e50;
  font-size: 18px;
}

.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.filter-btn {
  padding: 8px 16px;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
  transition: all 0.3s;
  font-weight: 500;
}

.filter-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.filter-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: transparent;
}

.statistics {
  display: flex;
  gap: 20px;
  padding-top: 16px;
  border-top: 2px solid #f0f0f0;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stat-item .label {
  color: #666;
  font-size: 14px;
}

.stat-item .value {
  font-size: 18px;
  font-weight: bold;
  color: #2c3e50;
}

.stat-item .value.highlight {
  color: #667eea;
}
</style>
