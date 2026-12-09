import request from 'supertest'
import mongoose from 'mongoose'
import app from '../app.js'
import connectDB from '../db.js'

describe("User API Testing", () => {

    beforeAll(async () => {
        await connectDB()
    })

    afterAll(async () => {
        await mongoose.disconnect()
    })

    test("GET /api/users", async () => {
        const response = await request(app)
            .get('/api/user')

        expect(response.status).toBe(200)
    })

})