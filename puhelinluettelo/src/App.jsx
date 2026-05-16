import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456' },
    { name: 'Ada Lovelace', number: '39-44-5323523' },
    { name: 'Dan Abramov', number: '12-43-234345' },
    { name: 'Mary Poppendieck', number: '39-23-6423122' }
  ])

  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')

  const searched = persons.filter(person => person.name.toLowerCase().includes(search.toLowerCase()))
  const showedNames = searched.map(person => <p key={person.name}>{person.name} {person.number}</p>)

  // Input field handlers
  const changeNameInput = event => {
    setNewName(event.target.value)
  }

  const changeNumberInput = event => {
    setNewNumber(event.target.value)
  }

  const changeSearchInput = event => {
    setSearch(event.target.value)
  }

  const addPerson = () => {
    event.preventDefault()
    
    if (persons.find(person => person.name == newName)) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    const personObject = {
       name: newName,
       number: newNumber
    }
    

    setPersons(persons.concat(personObject))

    setNewName('')
    setNewNumber('')
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <input value={search} onChange={changeSearchInput} />
      <h2>add a new</h2>
      <form>
        <div>name: <input value={newName} onChange={changeNameInput} /></div>
        <div>number: <input value={newNumber} onChange={changeNumberInput} /></div>
        <div>
          <button type="submit" onClick={addPerson}>add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {showedNames}
    </div>
  )

}

export default App