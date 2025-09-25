import { computed } from 'vue'

export function useWeatherCard(current: any, isCelsius: any) {
  const unit = computed(() => (isCelsius.value ? 'C' : 'F'))

  const temp = computed(() =>
    isCelsius.value ? Math.round(current.value.main.temp) : Math.round(current.value.main.temp * 9 / 5 + 32)
  )

  const tempMin = computed(() =>
    isCelsius.value ? Math.round(current.value.main.temp_min) : Math.round(current.value.main.temp_min * 9 / 5 + 32)
  )

  const tempMax = computed(() =>
    isCelsius.value ? Math.round(current.value.main.temp_max) : Math.round(current.value.main.temp_max * 9 / 5 + 32)
  )

  const formattedDate = computed(() => {
    const date = new Date()
    const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })
    const day = date.getDate()

    return `${weekday}, ${day}`
  })

  return { unit, temp, tempMin, tempMax, formattedDate }
}
