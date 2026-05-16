import { useState, useEffect } from 'react'
import axios from 'axios'

import personsService from './services/persons'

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
      if (confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
        const person = persons.find(person => person.name === newName)

        const updatedPerson = {...person, number: newNumber }
        personsService
        .updateNumber(person.id, updatedPerson)
        .then(
          setPersons(
            persons.map(p => p.name !== person.name ? p : updatedPerson)
          ),

          setNewName(''),
          setNewNumber('')
        )
        return
      }
      return
    }

    const personObject = {
       name: newName,
       number: newNumber
    }

    personsService
      .addPerson(personObject)
      .then(() => {
        setPersons(persons.concat(personObject))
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

const Persons = ({ persons, deletePerson }) => {
  return (
    <div>
      {persons.map(person => (
        <p key={person.name}>
          {person.name} {person.number} <button onClick={() => deletePerson(person)}>delete</button>
        </p>
      ))}
    </div>
  )
}

const App = () => {
  const [persons, setPersons] = useState([])

  useEffect(() => {
    personsService
      .getAll()
      .then(data => setPersons(data))
  }, [])

  const [search, setSearch] = useState('')

  const searched = persons.filter(person => person.name.toLowerCase().includes(search.toLowerCase()))

  const deletePerson = (person) => {
    if (window.confirm(`Delete ${person.name} ?`)) {
      personsService
        .deletePerson(person.id)
        .then((data) => {
          setPersons(persons.filter(filteredPerson => filteredPerson.id !== person.id))
        })
    }
  }
  
  return (
    <div>
      <h2>Phonebook</h2>
      <Filter search={search} setSearch={setSearch} />
      <h2>add a new</h2>
      <PersonForm persons={persons} setPersons={setPersons} />
      <h2>Numbers</h2>
      <Persons persons={searched} deletePerson={deletePerson} />
    </div>
  )

}

export default App