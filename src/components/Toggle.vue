<template>
  <div class="flex items-center space-x-2 flex-col">
    <label class="flex items-center cursor-pointer">
    <input type="checkbox" v-model="localValue" class="hidden" />
    <div class="pl-1 w-12 h-6 bg-[#2D5D90] rounded-full flex items-center">
      <div
        class="w-4 h-4 bg-yellow-200 rounded-full transform transition"
        :class="{ 'translate-x-6': !localValue }"
      />
    </div>
    </label>
    <div class="justify-between w-12 flex text-md pr-2">
      <span>C</span>
      <span>F</span>
    </div> 
  </div>
</template>

<script setup lang="ts">
import { toRef } from 'vue'
import { useToggle } from '../composables/useToggle'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const localValue = useToggle(toRef(props, 'modelValue'), emit)

</script>
