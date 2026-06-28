const cookieParser = require('cookie-parser')
const cors = require('cors')
const express = require('express')
const helmet = require('helmet')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')

const { errorHandler, notFound } = require('./middlewares/error.middleware')
const routes = require('./routes')

const app = express()

const allowedOrigin = process.env.CLIENT_URL || 'http://localhost:5173'

app.use(helmet())
app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  }),
)
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(morgan('dev'))
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 120 }))

app.get('/', (_request, response) => {
  response.json({ message: 'AcePrep API is running' })
})

app.use('/api', routes)
app.use(notFound)
app.use(errorHandler)

module.exports = app
