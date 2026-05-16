import axios from 'axios'

const getWeather = (city) => {
    const request = axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_WEATHER_KEY}`)
    return request.then(request => request.data)
}

const getWeatherIcon = (code) => {
  return `https://openweathermap.org/img/wn/${code}@2x.png`
}

export default { getWeather, getWeatherIcon }