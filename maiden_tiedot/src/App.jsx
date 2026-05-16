import countryService from './services/country'
import weather from './services/weather'
import weatherService from './services/weather'

import { useState, useEffect } from 'react'

const CountryList = ({ filteredNames, onShow }) => {
  return (
    <div>
      {filteredNames.map(name => (
        <p key={name}>
          {name} <button onClick={() => onShow(name)}>show</button>
        </p>
      ))}
    </div>
  )
}

const Country = ({ country }) => {
  return (
    <div>
      <h2>{country.name.common}</h2>

      <p>Capital: {country.capital}</p>
      <p>Area: {country.area}</p>

      <h4>Languages</h4>

      <ul>
        {Object.values(country.languages).map(language => (
          <li key={language}>{language}</li>
        ))}
      </ul>

      <img src={country.flags.png} alt="country.flags.alt" />

      <Weather country={country} />
    </div>
  )
}

const Weather = ({ country }) => {
  const [weather, setWeather] = useState()

  useEffect(() => {
    weatherService
      .getWeather(country.capital)
      .then((weather) => {
        setWeather(weather)
        console.log(weather)
      })
  }, [country])

  if (!weather) return <p>Loading weather...</p>

  return (
    <div>
      <p>Temperature {weather.main.temp} Celsius</p>

      <img src={weatherService.getWeatherIcon(weather.weather[0].icon)} alt="" />

      <p>Wind {weather.wind.speed} m/s</p>
    </div>
  )
}

const Names = ({ filteredNames, onShow, selectedCountry }) => {
  if (filteredNames.length > 10) {
    return <p>Too many matches, specify another filter</p>
  }

  if (filteredNames.length === 0) {
    return <p>No results found!</p>
  }

  if (selectedCountry) {
    return <Country country={selectedCountry} />
  }

  if (filteredNames.length === 1) {
    onShow(filteredNames[0])
  }

  return <CountryList filteredNames={filteredNames} onShow={onShow} />
}

const App = () => {

  const [names, setNames] = useState([])
  const [searchField, setSearchField] = useState('')
  const [country, setCountry] = useState(null)

  useEffect(() => {
    countryService
      .getCountryNames()
      .then((countries) => {
        setNames(countries)
      })
  }, [])

  useEffect(() => {
    setCountry(null)
  }, [searchField])

  const handleShowCountry = (name) => {
    countryService
      .getCountry(name)
      .then(data => setCountry(data))
  }

  const filteredNames = names.filter(name =>
    name.toLowerCase().includes(searchField.toLowerCase())
  )

  console.log(filteredNames)

  return (
    <div>
      <input value={searchField} onChange={(event) => setSearchField(event.target.value)} />

      <Names
        filteredNames={filteredNames}
        onShow={handleShowCountry}
        selectedCountry={country}
      />
    </div>
  )
}

export default App
