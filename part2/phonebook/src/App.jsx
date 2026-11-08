import { useState, useEffect } from 'react'
import axios from 'axios'
import personsService from './services/persons'
import Notification from './Notification'


const Filter = ({searchValue, handleSearch}) => {
  return (
    <div>
      Filter: <input onChange={(e) => {handleSearch(e.target.value)}} value={searchValue} />
    </div>
  )
}

const PersonForm = ({name, phone, handleForm, updateName, updatePhone}) => {
  return (
    <form onSubmit={handleForm}>
      <div>
        name: <input onChange={e => updateName(e.target.value)} value={name} />
      </div>
        <div>
        phone: <input onChange={e => updatePhone(e.target.value)} value={phone} type="phone" />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  );
}

const Persons = ({persons, search, deletePerson}) => {
  return (
    persons.filter(p => p.name.includes(search))
      .map(
        (person)=>{
          return (
            <div key={person.name}>
              {person.name} {person.phone}<button id={person.id} onClick={deletePerson}>Delete</button>
            </div>
          )
        }
      )
  );
}

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [search, setSearch] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    console.log('effect')
    
    personsService.
      getAll().
      then(persons => {
        console.log('promise fulfilled')
        setPersons(persons)
        console.log(persons)
      })
  }, [])

  const handleNameChange = (e) => {
    e.preventDefault();
    setNewName(e.target.value);
  }

  const handleForm = (e) => {
    e.preventDefault();
    if (persons.some(p => p.name === newName)){
      const person = persons.filter(p => p.name == newName)
      if (window.confirm(`${newName} already exists in the phonebook. Do you want to update phone number?`)) {
        personsService.update(person[0].id, {...person[0], phone: newPhone})
        .then(data => {
          setPersons([...persons.filter(p => p.name != newName), data])
        })
        .catch(() => {
          setErrorMessage(`Information about ${newName} was deleted.`);
          setTimeout(() => {
            setSuccessMessage('')
          }, 2000)
        })
      }
    } else {
    personsService
      .create({name: newName, phone: newPhone})
      .then((data) => {
          setPersons([...persons, data])
          setSuccessMessage(`Added ${newName}`);
          setTimeout(() => {
            setSuccessMessage('')
          }, 2000)
          setNewName("");
          setNewPhone("");
        }
      )
      .catch(error => {
        console.log(error.response.data.error)
        setErrorMessage(error.response.data.error);
        setTimeout(() => {
          setErrorMessage('')
        }, 5000)
      })
    }
    
  }

  const handleDelete = (e) => {
    const person = persons.filter(p => p.id == e.target.id)
    if (window.confirm(`Delete ${person[0].name}?`)) {
      personsService.deletePerson(e.target.id)
      .then(
        setPersons(persons.filter(p => p.id != e.target.id))
      )
    }
  }

  return (
    <div>
      {successMessage && <Notification message={successMessage} error={false} />}
      {errorMessage && <Notification message={errorMessage} error={true} />}
      <h2>Phonebook</h2>
      <Filter searchValue={search} handleSearch={setSearch} />
      <p>add new:</p>
      <PersonForm name={newName} phone={newPhone} handleForm={handleForm} updateName={setNewName} updatePhone={setNewPhone} />
      <h2>Numbers</h2>
      <Persons persons={persons} search={search} deletePerson={handleDelete}/>
      <div>debug: {newName}</div>
    </div>
  )
}

export default App