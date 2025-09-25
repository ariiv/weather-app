import { ref } from 'vue'
import { OPEN_WEATHER_API_KEY, OPEN_WEATHER_BASE_URL } from '../config/weather'
import type { CityFromSearch } from '../types'

interface OpenWeatherFindResponse {
  cod: string
  message: string
  count: number
  list: CityFromSearch[]
}

export function useCitySearch(emit: (event: 'citySelected', city: CityFromSearch) => void) {
  const query = ref('')
  const suggestions = ref<CityFromSearch[]>([])

  async function fetchCities() {
    if (query.value.length < 2) {
      suggestions.value = []

      return
    }

    try {
      const res = await fetch(
        `${OPEN_WEATHER_BASE_URL}/find?q=${encodeURIComponent(query.value)}&type=like&appid=${OPEN_WEATHER_API_KEY}&units=metric`
      )
      const data: OpenWeatherFindResponse = await res.json()

      suggestions.value = data.list ?? []
    } catch (error) {
      console.error('Error fetching cities:', error)
      suggestions.value = []
    }
  }

  function selectCity(city: CityFromSearch) {
    emit('citySelected', city)
    query.value = ''
    suggestions.value = []
  }

  function selectFirstSuggestion() {
    if (suggestions.value.length > 0) {
      selectCity(suggestions.value[0])
    }
  }

  return { query, suggestions, fetchCities, selectCity, selectFirstSuggestion }
}
