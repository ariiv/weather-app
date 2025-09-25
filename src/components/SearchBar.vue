<template>
  <div class="relative w-full max-w-md">
    <div class="relative w-full">
      <input
        v-model="query"
        @input="fetchCities"
        @keydown.enter="selectFirstSuggestion"
        type="text"
        class="w-full pl-4 pr-12 py-2 rounded-full bg-[#D9D9D9] text-[#0D1B2A]"
        placeholder="Search city..."
      />
      <img
        src="/magnifying-glass-solid-full.svg"
        alt="Search"
        class="absolute right-3 top-1/2 transform -translate-y-1/2 w-8 h-8 text-[#0D1B2A]"
      />
    </div>
    <ul v-if="suggestions.length" class="city-list absolute z-10 w-full text-[#0D1B2A] bg-[#D9D9D9] mt-1 rounded shadow-lg max-h-60 overflow-auto">
      <li
        v-for="city in suggestions"
        :key="city.id"
        @click="selectCity(city)"
        class="px-4 py-2 hover:bg-gray-200 cursor-pointer"
      >
        {{ city.name }}, {{ city.sys.country }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
  import { useCitySearch } from '../composables/useCitySearch'
  import type { CityFromSearch } from '../types'

  const emit = defineEmits<{
    (e: 'citySelected', city: CityFromSearch): void
  }>()
  const { query, suggestions, fetchCities, selectCity, selectFirstSuggestion } = useCitySearch(emit)

</script>
