const express = require('express')
const router = express.Router()

const {
        createTask,
        getTasks,
        updateTask,
        deleteTask,
        transferTasks
} = require('../controllers/tasksControllers.js')

const requireAuth = require('../middleware/requireAuth.js')

router.use(requireAuth)

// CREATE task
router.post('/', createTask)

// GET all tasks
router.get('/', getTasks)

// UPDATE a task
router.patch('/:id', updateTask)

// DELETE a task
router.delete('/:id', deleteTask)

/* 
Transitioning from using uuid to authentication.
Changes the tasks ownership id(user_id) from uuid to the users id
*/
router.patch('/:uuid/:new_id', transferTasks)

module.exports = router