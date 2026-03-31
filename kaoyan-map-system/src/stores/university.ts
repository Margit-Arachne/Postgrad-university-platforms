import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { University } from '@/data/universities';

export const useUniversityStore = defineStore('university', () => {
  // 所有高校数据
  const universities = ref<University[]>([]);
  
  // 当前选中的高校
  const selectedUniversity = ref<University | null>(null);
  
  // 筛选的科目
  const selectedSubject = ref<string>('');
  
  // 所有可用的科目列表
  const allSubjects = computed(() => {
    const subjectSet = new Set<string>();
    universities.value.forEach((uni: University) => {
      uni.subjects.forEach((subject: string) => subjectSet.add(subject));
    });
    return Array.from(subjectSet).sort();
  });
  
  // 根据筛选条件获取高校
  const filteredUniversities = computed(() => {
    if (!selectedSubject.value) {
      return universities.value;
    }
    return universities.value.filter((uni: University) => 
      uni.subjects.includes(selectedSubject.value)
    );
  });
  
  // 设置高校数据
  function setUniversities(data: University[]) {
    universities.value = data;
  }
  
  // 选中高校
  function selectUniversity(uni: University | null) {
    selectedUniversity.value = uni;
  }
  
  // 设置筛选科目
  function setSubject(subject: string) {
    selectedSubject.value = subject;
  }
  
  return {
    universities,
    selectedUniversity,
    selectedSubject,
    allSubjects,
    filteredUniversities,
    setUniversities,
    selectUniversity,
    setSubject
  };
});
