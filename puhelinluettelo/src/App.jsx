import { useState, useEffect } from 'react'
import axios from 'axios'

import personsService from './services/persons'

import Notification from './components/notification'

const Filter = ({ search, setSearch }) => {
  const changeSearchInput = event => {
    setSearch(event.target.value)
  }

  return (
    <input value={search} onChange={changeSearchInput} />
  )
}

const PersonForm = ({ persons, setPersons, setNotification }) => {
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
        .then(() => {
          setPersons(
            persons.map(p => p.name !== person.name ? p : updatedPerson)
          ),

          setNotification(`Changed number of ${person.name}`)
          setTimeout(() => {
            setNotification(null)
          }, 5000)
          
          setNewName(''),
          setNewNumber('')
        })
        .catch(err => {
          console.log(err);
          setNotification(`Information of ${person.name} has already been removed from the server`)
          setTimeout(() => {
            setNotification(null)
          }, 5000)
        })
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
      .then((returnedPerson) => {
        setPersons(persons.concat(returnedPerson))
      })
      .catch(err => {
        console.log(err);
        setNotification(`Information of ${person.name} has already been removed from the server`)
        setTimeout(() => {
          setNotification(null)
        }, 5000)
      })

    setNotification(`Added ${personObject.name}`)
    setTimeout(() => {
      setNotification(null)
    }, 5000)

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
        <p key={person.id}>
          {person.name} {person.number} <button onClick={() => deletePerson(person)}>delete</button>
        </p>
      ))}
    </div>
  )
}

const App = () => {
  const [persons, setPersons] = useState([])
  const [notification, setNotification] = useState(null)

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
          setNotification(`Deleted ${person.name}`)
          setTimeout(() => {
            setNotification(null)
          }, 5000)
        })
    }
  }
  
  return (
    <div>
      <h2>Phonebook</h2>
      <Notification text={notification} />
      <Filter search={search} setSearch={setSearch} />
      <h2>add a new</h2>
      <PersonForm persons={persons} setPersons={setPersons} setNotification={setNotification} />
      <h2>Numbers</h2>
      <Persons persons={searched} deletePerson={deletePerson} />
    </div>
  )

}

export default App