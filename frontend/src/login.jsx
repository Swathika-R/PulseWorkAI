import { useState } from 'react'
import axios from 'axios'
import './Login.css'

function Login() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = async (e) => {
        e.preventDefault()

        try {
            const result = await axios.post(
                'http://localhost:5000/login',
                {
                    email,
                    password
                }
            )

            alert('Login successful!')
            console.log(result.data)

        } catch (error) {
            console.log(error)
            alert('Login failed')
        }
    }

    return (
    <div className="login-container">
        <form className="login-form" onSubmit={handleLogin}>

            <h1>Login Page</h1>

            <input
                type="email"
                placeholder="Enter Email"
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <input
                type="password"
                placeholder="Enter Password"
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            <button type="submit">Login</button>

        </form>
    </div>
)
}

export default Login