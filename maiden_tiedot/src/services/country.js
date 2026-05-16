import axios from 'axios'

const getCountryNames = (search) => {
    const request = axios.get('https://studies.cs.helsinki.fi/restcountries/api/all')
    return request.then((response) => response.data.map(country => country.name.common))
}

const getCountry = (name) => {
    const request = axios.get(`https://studies.cs.helsinki.fi/restcountries/api/name/${name}`)
    
    if (request === null) {
        return null
    }

    return request.then((country) => country.data)
}

export default { getCountryNames, getCountry }