import countryService from './services/country'
import { useState, useEffect } from 'react'

const Names = ({ filteredNames }) => {
  const [country, setCountry] = useState(null)

  useEffect(() => {
    if (filteredNames.length === 1) {
      countryService
        .getCountry(filteredNames[0])
        .then(data => setCountry(data))
    }
  }, [filteredNames])

  if (filteredNames.length > 10) {
    return <p>Too many matches, specify another filter</p>
  }

  if (filteredNames.length === 0) {
    return <p>No results found!</p>
  }

  if (filteredNames.length === 1) {
    if (!country) return <p>Loading...</p>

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
      </div>
    )
  }

  return (
    <div>
      {filteredNames.map(name => (
        <p key={name}>{name}</p>
      ))}
    </div>
  )
}

const App = () => {

  const [names, setNames] = useState([])
  const [searchField, setSearchField] = useState('')

  useEffect(() => {
    countryService
      .getCountryNames()
      .then((countries) => {
        setNames(countries)
      })
  }, [])

  const filteredNames = names.filter(name =>
    name.toLowerCase().includes(searchField.toLowerCase())
  )

  console.log(filteredNames)

  return (
    <div>
      <input value={searchField} onChange={() => setSearchField(event.target.value)} />

    <Names filteredNames={filteredNames} />
    </div>
  )
}

export default App
