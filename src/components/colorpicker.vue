<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  color: {
    type: String,
    required: true
  }
});

const color = ref('#42b883');

if (props.color) {
  color.value = props.color;
}

</script>

<template>
  <div class="picker-container">
    <label for="colorPicker">Select Color:</label>
    <input 
      @change="$emit('onChange', color)"
      type="color"
      id="colorPicker"
      v-model="color"
    />
  </div>
</template>

<style scoped>
.preview {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  margin-top: 10px;
  border: 1px solid #ccc;
}
</style>