import React, { useState } from 'react'
import API from "../api/api.js"
import { useNavigate, userNavigate } from 'react-router-dom'
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const res = await API.post('/auth/login', (email, password));
            localStorage.setItem("token", res.data.token);
            navigate("/");
        } catch (error) {
            console.log(error)
            alert("LoginFailed :", error);
        }
    }
    return (
        <div>
            <h3>Login</h3>
            <input type="email" placeholder='Email' onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder='Password' onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
        </div>
    )
}

export default Login