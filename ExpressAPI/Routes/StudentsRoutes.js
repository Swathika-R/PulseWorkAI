import express from 'express'
import { getStudents, UpdateStudents } from '../Controller/Students.js'
let route=express.Router()

route.get('/',getStudents)
route.put('/:id', UpdateStudents)

export default route