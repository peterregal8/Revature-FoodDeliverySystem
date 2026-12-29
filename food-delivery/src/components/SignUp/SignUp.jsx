import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext'

const SignUp = () => {
    const { register } = useContext(AuthContext);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmedPassword: ''
    });

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value });
    };


    const handleSubmit = async(e) => {
        e.preventDefault();
        setError('');

        if (form.password !== form.confirmedPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            await register({
                name: form.name,
                email: form.email, 
                password: form.password,});
            navigate("/");
        }
        catch(error) {
            setError("Sign up failed: " + error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Sign Up</h2>
            <p style={{ color: 'red' }}>{error}</p>
            <br/>
            <input type="text" 
                    placeholder="Enter Name"
                    name='name'
                    value={form.name}
                    onChange={handleChange}
                    required
            />
            <br/>
            <input type="email" 
                    placeholder="Enter Email"
                    name='email'
                    value={form.email}
                    onChange={handleChange}
                    required
            />
            <br/>
            <input type="password" 
                    placeholder="Enter Password" 
                    name='password'
                    value={form.password}
                    onChange={handleChange}
                    required
            />
            <br/>
            <input type="password" 
                    placeholder="Confirm Password" 
                    name='confirmedPassword'
                    value={form.confirmedPassword}
                    onChange={handleChange}
                    required
            />
            <br/>

            <button type="submit">Sign Up</button>
        </form>
    );
}

export default SignUp;