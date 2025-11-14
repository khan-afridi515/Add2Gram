import React from 'react'
import '../App.css';
import { Link } from 'react-router-dom';

const SideBar = () => {
  return (
    <div className='px-2 py-3 h-[100vh]'>
      <h1 className='md:text-3xl md:text-3xl text-2xl font-bold md:ml-10 ml-2'>Ad2Gram</h1>
      <div className='my-5 flex flex-col justify-between gap-6 h-[90%] w-full'>
        <div className='flex flex-col gap-3'>
        <div className='flex gap-3 px-3 py-1 bg-blue-500'>
            <img src="sideBar/man.png" className='md:w-12 sm:w-8 w-8' alt="" />
            <p className='flex items-center text-white md:text-[16px] text-[14px]'>Yasir Khan</p>
        </div>
        <div className='w-full flex flex-col gap-2'>
            <Link to="/dish"><div className='w-full flex gap-4 py-3 px-2 navs'>
            <i className="fa-regular fa-house text-[22px]"></i>
            <p className='flex items-center md:text-[16px] text-[15px] '>Dashboard</p>
            </div></Link>

            <Link to="/comp"><div className='w-full flex gap-4 py-4 px-2 navs'>
             <img src="sideBar/signal.png" className='w-5.5 h-5.5 mt-0 bg-black' alt="" />
             <p className='flex items-center md:text-[16px] text-[15px]'>Campaigns</p>
            </div></Link>
        </div>
        </div>
        

        <div className='w-full flex gap-3 py-3 px-2 bg-blue-500'>
             <img src="sideBar/logout.png" className='w-6 h-6' alt="" />
             <p className='flex items-center md:text-[16px] text-[15px] text-white'>LogOut</p>
        </div>
      </div>
    </div>
  )
}

export default SideBar
