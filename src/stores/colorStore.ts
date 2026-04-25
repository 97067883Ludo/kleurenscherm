import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useColorStore = defineStore('colors', () => {
  // State
  const selectedColors = ref<string[]>([]);

  // Actions
  function addColor(hex: string = '#42b883') {
    selectedColors.value.push(hex);
  }

  function removeColor(index: number) {
    selectedColors.value.splice(index, 1);
  }

  function updateColor(index: number, newColor: string) {
    selectedColors.value[index] = newColor;
  }

  return { 
    selectedColors, 
    addColor, 
    removeColor, 
    updateColor 
  };
});