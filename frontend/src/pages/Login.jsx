import React, { useContext, useEffect, useState } from 'react'
import './Login.css'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'

const Login = () => {
  const [currentState, setCurrentState] = useState('Login')
  const { token, setToken, backendUrl ,navigate} = useContext(ShopContext)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    let response;

    if (currentState === 'Sign Up') {
      response = await axios.post(
        backendUrl + '/api/user/registerUser',
        { name, email, password }
      );
    } else {
      response = await axios.post(
        backendUrl + '/api/user/loginUser',
        { email, password }
      );
    }

    console.log("Login/Signup Response:", response.data);

    if (response.data.success) {
      
      // Save token
      localStorage.setItem("token", response.data.token);
      setToken(response.data.token);

      // Save userId
      if (response.data.user && response.data.user.id) {
        localStorage.setItem("userId", response.data.user.id);
      }

      // Navigate to home
      navigate('/');
    }

  } catch (err) {
    console.log("Login Error:", err);
  }
};

  useEffect(()=>{
    if(token){
    navigate('/');
    }
  },[token]);


  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>{currentState} —</h1>
        <form className="form" onSubmit={handleSubmit}>
         {currentState=='Login'?'': <input type="text" placeholder="Name" required onChange={(e)=>setName(e.target.value)} value={name} />}
          <input type="email" placeholder="Email" required onChange={(e)=>setEmail(e.target.value)} value={email} />
          <input type="password" placeholder="Password" required onChange={(e)=>setPassword(e.target.value)} value={password}/>
          <div className="links-row">
            <p style={{cursor:'pointer'}}>Forgot your password?</p>
            <div>{currentState=='Login'?<p onClick={()=>setCurrentState('Sign Up')} style={{cursor:'pointer'}}>Sign up</p>:<p onClick={()=>setCurrentState('Login')} style={{cursor:'pointer'}}>Login here</p>}</div>

           
           
          </div>
          <button type="submit" className="signup-btn">{currentState=='Login'?'Sing In':'Sign Up'}</button>
        </form>
      </div>
    </div>
  )
}

export default Login
