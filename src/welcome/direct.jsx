import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Direct = () => {
  const navigate = useNavigate();
  useEffect(()=>{
   setTimeout(()=>{
     navigate('/signIn')
   }, 2000)
  },[navigate])

  return (
    <div className='flex flex-col gap-2 justify-center items-center w-full h-[100vh]'>
      <div>
        <h1 className='lg:text-4xl md:text-3xl sm:text-2xl text-[18px]'>Redirecting you to our Telegram Channel...</h1>
      </div>
      <div>
        <img src="welcome/spinner.png" className='lg:w-15 md:w-14 sm:w-13 w-12' alt="" />
      </div>
      <div>
        <p className='lg:text-[21px] md:text-[19px] sm:text-[16px] text-[14px]'>You will be redirecting in 2 Seconds.</p>
      </div>
    </div>
  )
}

export default Direct
