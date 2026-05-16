import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '0406163772' }
  ]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const names = persons.map(person => <p key={person.name}>{person.name} {person.number}</p>)

  // Input field handlers
  const changeNameInput = event => {
    setNewName(event.target.value)
  }

  const changeNumberInput = event => {
    setNewNumber(event.target.value)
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
      <form>
        <div>name: <input value={newName} onChange={changeNameInput} /></div>
        <div>number: <input value={newNumber} onChange={changeNumberInput} /></div>
        <div>
          <button type="submit" onClick={addPerson}>add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {names}
    </div>
  )

}

export default App