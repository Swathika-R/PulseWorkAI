import express from 'express'
import {
    users,
    singleusers,
    create,
    update,
    remove
} from '../Controller/User.js'

const router = express.Router()

router.get('/', users)
router.get('/:id', singleusers)
router.post('/', create)
router.put('/:id', update)
router.delete('/:id', remove)

export default router