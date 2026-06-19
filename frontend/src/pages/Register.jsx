import React, {  useState } from 'react'
import { Link } from 'react-router-dom';
import '../styles/auth.css'

function Register() {
  const [registerForm, setregisterForm] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setregisterForm((prev) => ({
      ...prev,
      [name]: value
    }));

  }


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ registerForm })
      });
      const data = await res.json();
      console.log(res, data)
    } catch (error) {
      console.error(error)
      setLoading(false);

    } finally {
      setLoading(false);

    }
  }
  return (
    <div className='auth-container'>
      <div className='auth-con'>
        <h2>Register</h2>
        <form action="">
          <div className='auth-form-div'>
            <label htmlFor="" >Name</label>
            <input type='text' name="name" placeholder='Enter your name' value={registerForm.name} required onChange={(e) => changeEventHandler(e)} />
          </div>
          <div className='auth-form-div'>
            <label htmlFor="">Email</label>
            <input type='text'  name="email" placeholder='Enter your email' value={registerForm.email} required onChange={(e) => changeEventHandler(e)} />
          </div>
          <div className='auth-form-div'>
            <label htmlFor="" name="email">Password</label>
            <input type='text' name='password' placeholder='Enter your password' required value={registerForm.password} onChange={(e) => changeEventHandler(e)} />
          </div>

          <button disabled={
            !registerForm.name ||
            !registerForm.email ||
            !registerForm.password
          } onClick={handleSubmit} className='login-btn'>{loading ? 'Please wait signing in' : 'Register'}</button>
          <div className='auth-footer'>
            Do you have an account?{" "}
            <Link to='/login'>Login</Link>
          </div>

        </form>
      </div>

    </div>
  )
}

export default Register