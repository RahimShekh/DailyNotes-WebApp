import React, { useState } from 'react'
import Navbar from '../../components/Navbar'
import {Link} from 'react-router-dom'
import PasswordInput from '../../components/input/PasswordInput'
import { validateEmail } from '../../utils/helper';

function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState(null);

  const handleLogin = (e) =>{
    e.preventDefault();

    if(!validateEmail(email))
    {
      setError("Please enter a valid email address");
      return;
    }
    if(!password)
    {
      setError("Please enter the password");
      return;
    }

    setError(""); // if email is correct then remove error

    //login api call

  }
  return (
    <>
    <Navbar/>
    <div className='min-h-screen bg-slate-100 flex justify-center items-center'>
      <div className='flex justify-center items-center mt-10 '>
      <div className='w-96 border rounded-md px-7 py-10 shadow-md -translate-y-4 bg-white'>
        <form onSubmit={handleLogin}>
          <h4 className='text-3xl mb-7'>Login</h4>
          <input className='w-full border-[1.5px] rounded-md px-3 py-2 ' 
          type="text" placeholder='Email'
          value={email} 
          onChange={(e)=> setEmail(e.target.value)}/>

          <PasswordInput 
          value={password}
          onChange={(e)=> setPassword(e.target.value)}/>

          {error ? <p className='text-red-500 text-xs pb-1'>{error}</p> : " "}
          <button className='w-full bg-blue-500 rounded-md px-3 py-2 mt-7 text-white'>Login</button>

          <p className='text-sm text-center mt-4'>Not registered yet?{" "}
            <Link  className='font-medium text-primary underline text-blue-500' to="/signup">
                Create an Account
            </Link>
          </p>
        </form>
      </div>
    </div>
    </div>
    </>
  )
}

export default Login