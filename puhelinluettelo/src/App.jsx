import { useState, useEffect } from 'react'
import axios from 'axios'

const Filter = ({ search, setSearch }) => {
  const changeSearchInput = event => {
    setSearch(event.target.value)
  }

  return (
    <input value={search} onChange={changeSearchInput} />
  )
}

const PersonForm = ({ persons, setPersons }) => {
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const changeNameInput = event => {
    setNewName(event.target.value)
  }

  const changeNumberInput = event => {
    setNewNumber(event.target.value)
  }

  const addPerson = (event) => {
    event.preventDefault()
    
    if (persons.find(person => person.name === newName)) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    const personObject = {
       name: newName,
       number: newNumber
    }
    

    setPersons(persons.concat(personObject))

    axios
      .post('http://localhost:3001/persons', personObject)
      .catch(err => {
        console.log(err)
      })

    setNewName('')
    setNewNumber('')
  }

  return (
    <form>
      <div>name: <input value={newName} onChange={changeNameInput} /></div>
      <div>number: <input value={newNumber} onChange={changeNumberInput} /></div>
      <div>
        <button type="submit" onClick={addPerson}>add</button>
      </div>
    </form>
  )
}

const Persons = ({ persons }) => {
  return (
    <div>
      {persons.map(person => (
        <p key={person.name}>
          {person.name} {person.number}
        </p>
      ))}
    </div>
  )
}

const App = () => {
  const [persons, setPersons] = useState([])

  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        console.log(response.data)
        setPersons(response.data)
      })
  }, [])

  const [search, setSearch] = useState('')

  const searched = persons.filter(person => person.name.toLowerCase().includes(search.toLowerCase()))
  
  return (
    <div>
      <h2>Phonebook</h2>
      <Filter search={search} setSearch={setSearch} />
      <h2>add a new</h2>
      <PersonForm persons={persons} setPersons={setPersons} />
      <h2>Numbers</h2>
      <Persons persons={searched} />
    </div>
  )

}

export default App