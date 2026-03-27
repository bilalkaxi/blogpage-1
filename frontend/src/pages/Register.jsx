import React, { useState } from 'react'
import API from '../api/api.js'
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            await API.post('/auth/register', { name, email, password });
            navigate('/login');
        } catch (error) {
            console.log(error)
            alert("RegisterationFailed :", error);

        }
    }
    return (
        <div>
            <h2>Register</h2>
            <input type="text" name="name" id="name" placeholder='Name' onChange={(e) => setName(e.target.value)} />
            <input type="email" name="email" id="Email" placeholder='Email' onChange={(e) => setEmail(e.target.value)} />
            <input type="password" name="password" id="Password" placeholder='Password' onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handleRegister}>Register Here</button>
        </div>
    )
}

export default Register