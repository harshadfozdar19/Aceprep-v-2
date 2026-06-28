const mongoose = require('mongoose')

async function connectDB() {
  const { MONGO_URI } = process.env

  if (!MONGO_URI) {
    console.warn('MONGO_URI is not set. Starting server without a database connection.')
    return null
  }

  await mongoose.connect(MONGO_URI)
  return mongoose.connection
}

module.exports = connectDB
