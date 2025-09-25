<template>
  <div
    v-if="city && current"
    class="mt-6 p-6 py-10 rounded-3xl shadow-lg w-80 text-center content-center grid"
  >
    <h3 class="text-[1.5rem] text-[#0D1B2A]">{{ city.name }}, {{ city.country }}</h3>
    <h2 class="text-3xl font-bold text-[#0D1B2A] mb-4">{{ formattedDate }}</h2> 
    <div class="text-7xl justify-self-center rounded-[4vw] md:rounded-[2vw]  w-auto bg-[#1B3A57] font-bold object-fit p-6 px-10 my-4 text-yellow-200">
      {{ temp }}°{{ unit }}
    </div>
    <p class="text-[#0D1B2A] mt-3 text-xl">{{ tempMin }} ° / {{ tempMax }} °</p>
  </div>
</template>

<script setup lang="ts">
import { toRef } from 'vue'
import { useWeatherCard } from '../composables/useWeatherCard'
import type { City, WeatherItem } from '../types'

const props = defineProps<{
  city: City
  current: WeatherItem
  isCelsius: boolean
}>()

const { unit, temp, tempMin, tempMax, formattedDate } = useWeatherCard(
  toRef(props, 'current'),
  toRef(props, 'isCelsius')
)
</script>
