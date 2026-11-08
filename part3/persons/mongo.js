// const mongoose = require('mongoose')
import mongoose from 'mongoose'

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://seomarketinggenius_db_user:${password}@cluster0.i5mfmtg.mongodb.net`

mongoose.set('strictQuery',false)

mongoose.connect(url, { family: 4 })

const phonebookSchema = new mongoose.Schema({
  name: String,
  phone: String,
})

const Phonebook = mongoose.model('Phonebook', phonebookSchema)
if (process.argv.length === 5) {
  const phone = new Phonebook({
    name: process.argv[3],
    phone: process.argv[4],
  })

  phone.save().then(() => {
    console.log('phone saved!')
    mongoose.connection.close()
  })
} else {
  Phonebook.find({}).then(result => {
    result.forEach(note => {
      console.log(note)
    })
    mongoose.connection.close()
  })
}
