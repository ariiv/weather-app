export interface City {
  id: number
  name: string
  country: string
}

export interface CityFromSearch {
  id: number
  name: string
  sys: { country: string }
}

export interface WeatherItem {
  main: {
    temp: number
    temp_min: number
    temp_max: number
  }
  weather: {
    id: number
    main: string
    description: string
  }[]
}

export interface WeatherData {
  cod: string | number
  city: City
  list: WeatherItem[]
}
