<template>
  <div class="min-h-screen bg-gradient-to-r from-[#0D1B2A] to-[#2D5D90] text-[#FFF9A6] flex flex-col items-center">
    <header class="w-full bg-[#0D1B2A] py-4 px-4 md:py-6 md:px-8 flex items-center space-x-1 shadow-md justify-center md:justify-start">
      <img src="/favicon.svg" alt="Logo" class="w-8 h-8 md:w-10 md:h-10 object-contain justify-self-center" />
      <h1 class="text-3xl">weather-app</h1>
    </header>

    <main class="main-item-class flex flex-col items-left w-full space-y-6 px-8 max-w-md mt-10 md:mt-[6rem]">
      <SearchBar @citySelected="onCitySelected" class="w-full rounded-full"/>
      <WeatherCard
        v-if="selectedCity"
        :city="selectedCity.city"
        :current="selectedCity.current"
        :is-celsius="isCelsius"
        class="w-full bg-[#2D5D90] rounded-2xl p-6 shadow-lg text-center"
      />

      <div v-if="selectedCity" class="justify-self-start flex">
        <Toggle v-model="isCelsius" />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'  
import SearchBar from '../src/components/SearchBar.vue'
import WeatherCard from '../src/components/WeatherCard.vue'
import Toggle from '../src/components/Toggle.vue'
import { useWeather } from '../src/composables/useWeather'

const { selectedCity, onCitySelected } = useWeather()
const isCelsius = ref(true)
</script>
