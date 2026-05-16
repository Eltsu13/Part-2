import axios from 'axios'

const baseUrl = 'http://localhost:3001/persons/'

const getAll = () => {
    const request = axios.get(baseUrl)
    return request.then(response => response.data)
}

const addPerson = (object) => {
    const request = axios.post(baseUrl, object)
    return request.then(response => response.data)
}

const deletePerson = (id) => {
    const request = axios.delete(baseUrl + id, id)
    return request.then(response => response.data)
}

const updateNumber = (id, newObject) => {
    const request = axios.put(baseUrl + id, newObject)
    return request.then(() => request.data)
} 

export default { getAll, addPerson, deletePerson, updateNumber }