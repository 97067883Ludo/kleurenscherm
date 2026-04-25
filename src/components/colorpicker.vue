<script setup>

const props = defineProps({
  color: {
    type: String,
    required: true
  }
});

</script>

<template>
  <div class="picker-container">
    <label for="colorPicker">Select Color:</label>
    <input 
      @change="$emit('onChange', props.color)"
      type="color"
      id="colorPicker"
      v-model="props.color"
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