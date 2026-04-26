import { defineStore } from 'pinia';
import Cookies from 'js-cookie';

export const useColorStore = defineStore('colors', {
  // 1. State: The data (old school data() style)
  state: () => ({
    selectedColors: [] as string[],
    nextWinnerIndex: 0
  }),

  // 2. Actions: Methods to change the state
  actions: {
    addColor(hex: string = '#42b883') {
      this.selectedColors.push(hex);
    },
    removeColor(index: number) {
      this.selectedColors.splice(index, 1);
    },
    updateColor(index: number, newColor: string) {
      this.selectedColors[index] = newColor;
    },
    incrementWinner() {
      // Loop back to 0 if we reach the end of the list
      this.nextWinnerIndex = (this.nextWinnerIndex + 1) % this.selectedColors.length;
    },
  },

  // 3. Persistence: The cookie-based config
  persist: {
    key: 'sdfsdfsdf', // Your specific key
    storage: localStorage,
  },
});