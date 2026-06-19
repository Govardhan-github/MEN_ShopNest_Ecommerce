import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import '../styles/auth.css'

function Login() {
    const [loginForm, setLoginForm] = useState({
        email: '',
        password: ''
    });

    const changeEventHandler = (e) => {
        const { name, val } = e.target;
        setLoginForm((prev) => ({
            ...prev,
            [name]: val
        }));

    }
    return (
        <div className='auth-container'>
            <div className='auth-con'>
                <h2>Login</h2>
                    <form action="">
                        <div className='auth-form-div'>
                            <label htmlFor="" name="email">Email</label>
                            <input type='text' placeholder='Enter your email' value={loginForm.email} required onChange={(e) => changeEventHandler(e)} />
                        </div>
                        <div className='auth-form-div'>
                            <label htmlFor="" name="email">Password</label>
                            <input type='text' name='password' placeholder='Enter your password' required value={loginForm.password} onChange={(e) => changeEventHandler(e)} />
                        </div>

                        <button className='login-btn'>Login</button>
                        <div className='auth-footer'>
                            Don't have an account?{" "}
                            <Link to='/register'>Register</Link>
                        </div>                    
                        
                    </form>
            </div>

        </div>
    )
}

export default Login