import mongoose from 'mongoose'

// const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

const url = process.env.MONGODB_URI

mongoose.connect(url, { family: 4 })
  .then(() => {
    console.log('connected to MongoDB')
  })
  .catch(error => {
    console.log('error connecting to MongoDB:', error.message)
  })

const phoneValidator = (p) => {
  return /^\d{2,3}-\d+$/.test(p)
}

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minLength: 3
  },
  phone: {
    type: String,
    minLength: 8,
    validate: {
      validator: phoneValidator
    }
  },
})

personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

const person = mongoose.model('Person', personSchema)

export default person
