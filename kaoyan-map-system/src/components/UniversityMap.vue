<template>
  <div class="map-container">
    <div ref="mapRef" class="map"></div>
    
    <!-- 高校信息弹窗 -->
    <div v-if="selectedUniversity" class="info-popup" @click.stop>
      <button class="close-btn" @click="closePopup">×</button>
      <h3>{{ selectedUniversity.name }}</h3>
      <p class="location">📍 {{ selectedUniversity.location }}</p>
      <p class="level">🏆 {{ selectedUniversity.level }}</p>
      <div class="subjects">
        <h4>考研科目:</h4>
        <div class="subject-tags">
          <span 
            v-for="subject in selectedUniversity.subjects" 
            :key="subject"
            class="subject-tag"
          >
            {{ subject }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import L from 'leaflet';
import { useUniversityStore } from '@/stores/university';
import type { University } from '@/data/universities';

const mapRef = ref<HTMLElement | null>(null);
const store = useUniversityStore();

let map: L.Map | null = null;
const markers: L.Marker[] = [];

// 初始化地图
const initMap = () => {
  if (!mapRef.value) return;
  
  // 创建地图，设置中国中心位置
  map = L.map(mapRef.value).setView([35.8617, 104.1954], 4);
  
  // 添加 OpenStreetMap 图层
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);
  
  // 添加标记
  addMarkers(store.universities);
};

// 添加高校标记
const addMarkers = (universities: University[]) => {
  // 清除现有标记
  markers.forEach(marker => marker.remove());
  markers.length = 0;
  
  universities.forEach(uni => {
    const marker = L.marker([uni.latitude, uni.longitude])
      .addTo(map!)
      .on('click', () => {
        store.selectUniversity(uni);
      });
    
    markers.push(marker);
  });
};

// 监听筛选条件变化
watch(() => store.filteredUniversities, (newUnis: University[]) => {
  addMarkers(newUnis);
}, { deep: true });

// 监听选中高校变化
watch(() => store.selectedUniversity, (newUni: University | null) => {
  if (newUni && map) {
    map.flyTo([newUni.latitude, newUni.longitude], 12, {
      duration: 1.5
    });
  }
});

onMounted(() => {
  initMap();
});

const closePopup = () => {
  store.selectUniversity(null);
};
</script>

<style scoped>
.map-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.map {
  width: 100%;
  height: 100%;
}

.info-popup {
  position: absolute;
  top: 20px;
  right: 20px;
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-width: 350px;
  z-index: 1000;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #f0f0f0;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 20px;
  color: #666;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.close-btn:hover {
  background: #e0e0e0;
  color: #333;
}

.info-popup h3 {
  margin: 0 0 12px 0;
  color: #2c3e50;
  font-size: 20px;
}

.location,
.level {
  margin: 8px 0;
  color: #555;
  font-size: 14px;
}

.subjects {
  margin-top: 16px;
}

.subjects h4 {
  margin: 0 0 8px 0;
  color: #2c3e50;
  font-size: 14px;
}

.subject-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.subject-tag {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}
</style>
