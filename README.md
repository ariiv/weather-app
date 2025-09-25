# Minimalistic weather app

Simple and minimalistic Vue + Nuxt weather application that allows users to search for cities and view current weather data with a toggle for Celsius/Fahrenheit.

## Features
* Search for cities and select from suggestions
* View current temperature, min/max temperatures, and weather conditions
* Toggle between Celsius and Fahrenheit
* Responsive design for desktop, tablet, and mobile
* Cache weather results to avoid multiple API calls for the same city
* Page indexing so when a user opens the page from another browser with a city ID, it will show results directly

## Prototype
There also was created Figma design prototype for this app: https://www.figma.com/design/UXJcGi54rHrScr6AtouMHI/weather-app?node-id=0-1&t=xHha7jonIVlK2wbs-1 

## Setup

1. Clone the repository
git clone https://github.com/ariiv/weather-app.git

2. Go into the project folder
cd weather-app

3. Install dependencies
npm install

4. Run the dev server
npm run dev

## Configuration

Add your api key to config/weather.ts file
export const OPEN_WEATHER_API_KEY = 'YOUR_API_KEY'
