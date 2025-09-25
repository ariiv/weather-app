import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { OPEN_WEATHER_API_KEY, OPEN_WEATHER_BASE_URL } from '../config/weather'
import type { City, WeatherData, WeatherItem, CityFromSearch } from '../types'

export function useWeather() {
  const route = useRoute()
  const router = useRouter()
  const selectedCity = ref<{ city: City; current: WeatherItem } | null>(null)
  const weatherCache = new Map<number, WeatherData>()

  async function loadWeather(cityId: number) {
    if (weatherCache.has(cityId)) {
      selectedCity.value = { city: weatherCache.get(cityId)!.city, current: weatherCache.get(cityId)!.list[0] }
      return
    }

    try {
      const res = await $fetch<WeatherData>(
        `${OPEN_WEATHER_BASE_URL}/forecast?id=${cityId}&units=metric&appid=${OPEN_WEATHER_API_KEY}`
      )
      if (res.cod.toString() === '200' && res.list?.length) {
        weatherCache.set(cityId, res)
        selectedCity.value = { city: res.city, current: res.list[0] }
      } else {
        throw new Error('Invalid weather data')
      }
    } catch (error) {
      console.warn('Failed to fetch weather:', error)
      router.replace({ query: {} })
      selectedCity.value = null
    }
  }

  async function onCitySelected(cityFromSearch: CityFromSearch) {
    router.replace({ query: { city: cityFromSearch.id } })
    await loadWeather(cityFromSearch.id)
  }

  watch(
    () => route.query.city,
    async (cityId) => {
      if (!cityId) {
        selectedCity.value = null
        return
      }
      await loadWeather(Number(cityId))
    },
    { immediate: true }
  )

  onMounted(async () => {
    const cityId = route.query.city
    if (cityId) await loadWeather(Number(cityId))
  })

  return { selectedCity, onCitySelected }
}
