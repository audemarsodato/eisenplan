require('dotenv').config()

const cors = require('cors')
const mongoose = require('mongoose')
const express = require('express')
const app = express()

const tasksRoutes = require('./routes/tasksRoutes.js')
const useRoutes = require('./routes/userRoutes.js')
const requestLogger = require('./middleware/requestLogger.js')

app.use(cors(process.env.FRONTEND_URL))
app.use(express.json())
app.use(requestLogger)

app.use('/api/users', useRoutes)
app.use('/api/tasks', tasksRoutes)

mongoose.connect(process.env.MONGODB_URI)
        .then(() => {
                console.log('connected to db')
                app.listen(process.env.PORT, () => {
                        console.log('listening on port', process.env.PORT)
                })
        })
        .catch(error => {
                console.log(error)
        })