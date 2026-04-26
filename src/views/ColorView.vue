<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useColorStore } from '@/stores/colorStore';
import confetti from 'canvas-confetti';

const colorStore = useColorStore();

// --- UI STATE ---
const currentColor = ref('#ffffff');
const isRunning = ref(false);
const winnerHex = ref<string | null>(null);

/**
 * Main click handler for the entire screen
 */
function handleScreenClick() {
  if (colorStore.selectedColors.length === 0) {
    alert("No colors found! Add some colors in the settings first.");
    return;
  }

  // If a winner is already shown and we aren't spinning, 
  // the next click resets the text to "TAP TO START"
  if (winnerHex.value && !isRunning.value) {
    winnerHex.value = null;
  }

  runSequence();
}

/**
 * Logic: Cycles randomly through the list, then lands on the next sequential index
 */
function runSequence() {
  if (isRunning.value) return;

  isRunning.value = true;
  winnerHex.value = null;
  
  // Deterministic target based on store state
  const targetIndex = colorStore.nextWinnerIndex;
  
  let iterations = 0;
  const maxIterations = 45; // Total number of color swaps
  let speed = 50;           // Starting speed in ms

  const shuffle = () => {
    iterations++;

    if (iterations < maxIterations) {
      // Pick a random visual color from the store for the shuffle effect
      const randomIndex = Math.floor(Math.random() * colorStore.selectedColors.length);
      currentColor.value = colorStore.selectedColors[randomIndex] ?? '#ffffff';
      
      // Gradually slow down for suspense (increase delay)
      if (iterations > maxIterations * 0.7) {
        speed += 35; 
      }
      
      setTimeout(shuffle, speed);
    } else {
      // --- THE FINAL LANDING ---
      const finalColor = colorStore.selectedColors[targetIndex];
      currentColor.value = finalColor ?? '#ffffff';
      winnerHex.value = finalColor ?? '#ffffff';
      
      // Update store state for the next session
      colorStore.incrementWinner();
      
      isRunning.value = false;
      
      // Trigger the party!
      triggerConfetti(finalColor ?? '#ffffff');
    }
  };

  shuffle();
}

/**
 * Confetti Physics
 */
function triggerConfetti(color: string) {
  const end = Date.now() + 2 * 1000; // 2 seconds of confetti

  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: [color, '#ffffff']
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: [color, '#ffffff']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());
}

onMounted(() => {
  // Set initial background to the first color in the list if available
  if (colorStore.selectedColors.length > 0) {
    currentColor.value = colorStore.selectedColors[0] ?? '#ffffff';
  }
});
</script>

<template>
  <div 
    class="randomizer-wrapper" 
    :style="{ backgroundColor: currentColor }"
    @click="handleScreenClick"
  >
  </div>
</template>

<style scoped>
.randomizer-wrapper {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
  overflow: hidden;
  /* Snap background color instantly for the shuffle effect */
  transition: background-color 0.05s ease-in; 
}

.content-layer {
  text-align: center;
  z-index: 10;
  pointer-events: none; /* Clicks pass through to the wrapper */
}

.display-box {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.status-label {
  color: white;
  letter-spacing: 0.4rem;
  font-size: 1.2rem;
  font-weight: 300;
  margin-bottom: 0;
  text-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

.hex-display {
  color: white;
  font-size: clamp(4rem, 15vw, 8rem); /* Responsive font size */
  font-weight: 900;
  margin: 0;
  text-shadow: 0 5px 25px rgba(0,0,0,0.4);
}

.shuffling-text {
  color: white;
  font-size: 4rem;
  font-weight: 900;
  letter-spacing: 0.2rem;
  animation: pulse 0.3s infinite alternate;
}

.ready-text {
  color: white;
  font-size: 3.5rem;
  font-weight: 900;
  text-shadow: 0 2px 10px rgba(0,0,0,0.2);
}

.hint {
  color: white;
  opacity: 0.7;
  font-weight: 500;
  margin-top: 1.5rem;
  font-size: 1.1rem;
}

/* Animations */
@keyframes pulse {
  from { transform: scale(0.98); opacity: 0.8; }
  to { transform: scale(1.05); opacity: 1; }
}

/* Hide scrollbars for true full-screen experience */
:global(body) {
  margin: 0;
  overflow: hidden;
}
</style>