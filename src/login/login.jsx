import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import { LoginUrl } from './loggedIn';


const Login = () => {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const userData = {
    email : email,
    password : pass
  }

  const HoleUrl = LoginUrl;
  const handleSubmit = (e) =>{
     e.preventDefault();
    //  navigate('/dish');
    console.log("This is email and password",email, pass);
    console.log(HoleUrl);

    axios.post(HoleUrl, userData)
    .then((res)=>{
      console.log(res);
    })

  }

  return (
    <div className='w-full min-h-screen flex justify-center items-center'>
      <div className='py-5 sm:px-5 px-2 border border-blue-500 border-1 rounded-md lg:w-130 md:w-115 sm:w-100 w-85 flex flex-col gap-4'>
        <div className='flex flex-col justify-center items-center gap-3'>
          <h1 className='lg:text-4xl md:text-3xl text-2xl font-bold'>Welcome To Ad2Gram</h1>
          <p className='lg:text-[18px] md:text-[16px] sm:text-[15px] text-[14px]   text-[rgba(115,115,115,1)];
'>Only authorized admin can access the dishboard</p>
        </div>
        <form action="" onSubmit={handleSubmit} className='w-full'>
 
        <div className='flex flex-col gap-4 justify-center items-center w-full'>
          <div className='flex flex-col gap-2 w-[98%]'>
            <label htmlFor="" className='lg:text-[15px] md:text-[14px] sm:text-[13px] text-[12px] '>User Name</label>
            <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} className='w-full rounded-md lg:text-[13px] md:text-[11px] text-[9px] px-4 py-3 outline:none border border-1 border-black bg-[#1A73E8] text-white' />
          </div>
          <div className='relative flex flex-col gap-2 w-[98%]'>
            <label htmlFor="" className='lg:text-[15px] md:text-[14px] sm:text-[13px] text-[12px]'>Password</label>
            <input type="Password" value={pass} onChange={(e)=>setPass(e.target.value)} className='w-full lg:text-[13px] md:text-[12px] sm:text-[11px] text-[10px] px-4 py-3 outline:none border border-1 border-black rounded-md' />
            <p className='lg:text-[14px] md:text-[13px] sm:text-[12px] text-[11px] absolute top-17 mt-2 right-1'>Forgot Password</p>
          </div>
          <div className='flex gap-2 items-start w-[98%] mt-5'>
            <input type="checkbox" className='mt-1.5 scale-115' />
            <p>Remember me</p>
          </div>

          <div className='w-35 mt-10 py-2 rounded-md bg-blue-500 text-white flex gap-3 justify-center items-center'>
            <img src="signIn.png" alt="" />
            <button type="submit" className='cursor-pointer'>Sign-in</button>
          </div>

        </div>

        </form>
      </div>
    </div>
  )
}

export default Login
