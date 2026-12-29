import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

function Login() {
    const [email, setEmail] =  useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const {login} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async(e) => {
        e.preventDefault();
        setError('');

        try {
            await login({email, password});
            navigate("/")
        }
        catch (error) {
            setError("Invalid email or password");
        }
    };


    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <p style={{ color: 'red' }}>{error}</p>
            <input type="email" 
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
            />
            <input type="password" 
                    placeholder="Enter Password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
            />
            <button type="submit">Login</button>
        </form>
    );
}
export default Login;