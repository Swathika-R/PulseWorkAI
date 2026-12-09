import express from 'express'
import {
    getTasks,
    updateTask,
    deleteTask
} from '../Controller/Task.js'

const router = express.Router()

router.get('/', getTasks)
router.put('/:id', updateTask)
router.delete('/:id', deleteTask)

export default router