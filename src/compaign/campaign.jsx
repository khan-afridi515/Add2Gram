import React, { useRef, useState } from 'react'
import { compaignDetail } from './compaigndata'

const Campaign = () => {

  const [mode, setMode] = useState(false);
  const tableRef = useRef();
  const formRef = useRef();

  const newData = () =>{
    setMode(true);
    console.log("Here are you")
  }

  const hideForm = () =>{
    setMode(false);
  }
  return (
    <div className='w-full'>
      <div className='relative lg:w-[100%] flex flex-col gap-5'>
        <div className='w-full flex justify-between'>
         <h1 className='lg:text-3xl sm:text-2xl text-xl font-bold'>Campaigns</h1>
         <button className='md:text-[15px] sm:text-[13px] text-[12px] py-1 px-2 bg-[#e0e0d1] rounded-md cursor-pointer' onClick={newData}>Add new Campaigns</button>
        </div>
        <div className={mode ? 'w-full blur-xs':'w-full'}>
            <table className='w-full border border-[rgba(178,190,202,1)]'>
              <thead className='border border-1 border-black'>
                <th className='border border-0 text-start py-2 px-3 lg:text-[14px] text-[13px]'>Compaign Name</th>
                <th className='border border-0 text-start py-2 px-3 lg:text-[14px] text-[13px]'>Created</th>
                <th className='border border-0 text-start py-2 px-3 lg:text-[14px] text-[13px]'>Total Clicks</th>
                <th className='border border-0 text-start py-2 px-3 lg:text-[14px] text-[13px]'>URL</th>
              </thead>
              {
                compaignDetail.map((item) => {
                    return(
                        <tbody className='mb-4'>
                         <td className='border border-0 py-5 px-3 lg:text-[14px] text-[13px]'>{item.name}</td>
                         <td className='border border-0 py-5 px-3 lg:text-[14px] text-[13px]'>{item.created}</td>
                         <td className='border border-0 py-5 px-3 lg:text-[14px] text-[13px]'>{item.clicks}</td>
                         <td className='border border-0 py-5 px-3 lg:text-[14px] text-[13px]'>{item.url}</td>
                        </tbody>
                    )
                })
               
              }
              
            </table>
        </div>

        <div className={mode ? 'absolute block top-20 z-60 bg-white right-100 px-2 py-2 flex flex-col gap-2 w-50 justify-center items-center border border-1 border-black rounded-md'
        :'absolute hidden top-20 z-60 bg-white right-100 px-2 py-2 flex flex-col gap-2 w-50 justify-center items-center border border-1 border-black rounded-md'}
        >
           <h1 className='text-md font-bold text-center'>Add New Data</h1>
          <form action="" className='flex flex-col justify-center items-center gap-2 w-full'>
             <input type="text" placeholder="Add Compaign Name here!" className='border border-black oultine-none py-1 px-2 text-[12px] rounded-md w-[98%]'/>
             <input type="text" placeholder="Add URL here!" className='border border-black oultine-none py-1 px-2 text-[12px] rounded-md w-[98%]'/>
             <button className='bg-blue-500 border rounded-md border-black oultine-none py-1 px-2 text-[12px] w-[95%] cursor-pointer' onClick={hideForm}>Add</button>
          </form>
        </div>

      </div>
    </div>
  )
}

export default Campaign
