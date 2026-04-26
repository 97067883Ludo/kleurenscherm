<script setup lang="ts">
import Colorpicker from '@/components/colorpicker.vue';
import { useColorStore } from '@/stores/colorStore';

const colorStore = useColorStore();

function handleUpdate(index: number, event: any) {
  // Extract hex string depending on your component's emit format
  const newColor = typeof event === 'string' ? event : event?.hex;
  if (newColor) {
    colorStore.updateColor(index, newColor);
  }
  console.log(colorStore.selectedColors)
}

colorStore.nextWinnerIndex = 0;
</script>

<template>
  <main>
    <div 
      v-for="(color, index) in colorStore.selectedColors" 
      :key="index" 
      style="display: flex; align-items: center; margin-bottom: 10px;"
    >
      <div 
        style="color: red; cursor:pointer; font-size: 20px; margin-right: 10px;" 
        @click="colorStore.removeColor(index)"
      >
        ✕
      </div>
      
      <Colorpicker 
        :color="color" 
        @onChange="handleUpdate(index, $event)" 
      />
    </div>

    <div style="display: flex; flex-direction: column; width: fit-content; gap: 10px;">
      <button @click="colorStore.addColor()">Add Color</button>
      
      <button 
        :disabled="colorStore.selectedColors.length === 0" 
        @click="$router.push('/kleuren')"
      >
        Naar kleuren scherm
      </button>
    </div>
  </main>
</template>