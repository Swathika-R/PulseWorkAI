
import { Register } from "../model/Register"
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    const { name, email, password } = req.body

    let user = await Register.find(email)
    if (user) {
        return res.status(400).json({ message: "User already exists" })
    }

    let pass = await bcrypt.hash(password, 10)
    let newuser = await Register.create({ name, email, password: pass })
    res.send('user created successfully', newuser)
}

export const login = async (req, res) => {
    const { email, password } = req.body

    let user = await Register.find(email)
    if (!user) {
        return res.send('user not existed')
    }

    let match = await bcrypt.compare(password, user.password)

    if(!match){
        return res.send('password not matched')
    }

    let token = jwt.sign({ id: user._id,
        email: user.email},
        'sowbakya17',
        { expiresIn: '1h' }
    )
    res.status(200).json({ message: 'Login successful', token })
}

export { register, login }
