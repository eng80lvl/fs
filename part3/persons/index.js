
import 'dotenv/config'
import express from 'express'
import morgan from 'morgan'
import cors from 'cors'

const app = express()
import Person from './models/person.js'

app.use(express.static('dist'))

app.use(cors())

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString()
  next()
})
app.use(express.json())

morgan.token('body', function getBody (req) {
  return JSON.stringify(req.body)
})

// app.use(morgan('tiny'))
app.use(morgan(':method :url :response-time :body'))

app.get('/', (request, response) => {
  response.send('<h1>Hello World!</h1>')
})

app.get('/api/persons', (request, response, next) => {
  Person.find({}).then(persons => {
    response.json(persons)
  })
    .catch(error => next(error))
})

app.post('/api/persons', (request, response, next) => {
  if (!request.body.name || !request.body.phone) {
    return response.status(400).end()
  }

  Person.find({}).then(persons => {
    if (persons.filter(p => p.name === request.body.name).length) {
      return response.status(400).json('name must be unique')
    }
    new Person({
      name: request.body.name,
      phone: request.body.phone
    }).save().then(savedPerson => {
      response.json(savedPerson)
    })
      .catch(error => next(error))
  })
    .catch(error => next(error))
})

app.get('/api/persons/:id', (request, response, next) => {
  Person.findById(request.params.id).then(person => {
    if (person) {
      response.json(person)
    } else {
      response.status(404).end()
    }
  })
    .catch(error => next(error))
})

app.put('/api/persons/:id', (request, response, next) => {
  Person.findById(request.params.id).then(person => {
    if (person) {
      person.name = request.body.name
      person.phone = request.body.phone
      person.save().then(person => {
        response.json(person)
      })
    } else {
      response.status(404).end()
    }
  })
    .catch(error => next(error))
})

app.delete('/api/persons/:id', (request, response, next) => {
  Person.findByIdAndDelete(request.params.id).then(person => {
    if (person) {
      response.status(200).end()
    } else {
      response.status(404).end()
    }
  })
    .catch(error => next(error))
})

app.get('/info', (request, response, next) => {
  Person.find({}).then(persons => {
    response.send(`<p>The phonebook contains info of ${persons.length}</p><p>${request.requestTime}</p>`)
  })
    .catch(error => next(error))
})

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  } else if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})