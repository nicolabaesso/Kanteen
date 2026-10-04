<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  max: { type: Number, default: 10 },
  readonly: { type: Boolean, default: false }
});

const emit = defineEmits(['update:modelValue']);

// Tracks the rating visually while the user is hovering
const hoverValue = ref(0);

// Determines which PrimeIcon to show for each position (1 through 5)
function getStarClass(index: number) {
  const value = hoverValue.value || props.modelValue;
  if (value >= index) return 'pi-star-fill';
  if (value >= index - 0.5) return 'pi-star-half-fill';
  return 'pi-star';
}

// Detects if the mouse is on the left (half) or right (full) side of the star
function handleMouseMove(event: MouseEvent, index: number) {
  if (props.readonly) return;

  const target = event.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  const x = event.clientX - rect.left;

  // If the cursor is before the halfway point of the icon width, it's a half-star
  const isHalf = x < rect.width / 2;
  hoverValue.value = isHalf ? index - 0.5 : index;
}

function handleMouseLeave() {
  if (props.readonly) return;
  hoverValue.value = 0; // Reset visual hover state to actual saved modelValue
}

function setRating() {
  if (props.readonly) return;
  // Emit the hover value as the new actual value when clicked
  emit('update:modelValue', hoverValue.value);
}
</script>

<template>
  <div class="custom-rating" @mouseleave="handleMouseLeave">
    <i
        v-for="i in max"
        :key="i"
        class="pi star-icon"
        :class="[getStarClass(i), { 'is-readonly': readonly }]"
        @mousemove="handleMouseMove($event, i)"
        @click="setRating"
    ></i>
  </div>
</template>

<style scoped>
.custom-rating {
  display: inline-flex;
  gap: -0.5rem;
}

.star-icon {
  font-size: 1.25rem;
  /* Using the primary color from your Kanteen Lara preset */
  color: var(--p-primary-color);
  cursor: pointer;
  transition: transform 0.1s ease;
}

.star-icon:hover:not(.is-readonly) {
  transform: scale(1.1);
}

.is-readonly {
  cursor: default;
}
</style>