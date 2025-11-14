import React from 'react'
import { Chart as Chartjs, defaults } from "chart.js/auto";
import { Line } from "react-chartjs-2";
import { graphData } from './line';

defaults.maintainAspectRatio = false;
defaults.responsive = true;

const Dishboard = () => {

  const clicksItem = [
    {
      categary: "Today's Clicks",
      number: "120"
    },
    {
      categary: "Weekly Clicks",
      number: "840"
    },
    {
      categary: "Monthly Clicks",
      number: "3600"
    },
    {
      categary: "Total Clicks",
      number: "12000"
    },
    {
      categary: "Total Subscribers Today",
      number: "3000"
    },
    {
      categary: "Total Unsubscribers Today",
      number: "120"
    },
  ]


  const tableData = [
    {
      compaignName: "Summer sale",
      Device: "Mobile",
      Browser: "Chrome",
      Country: "USA",
      Data: "2024-02-25",
      time: "11:30pm",
      ip: "192-1681-1"
    },
    {
      compaignName: "Back to schoole",
      Device: "Desktop",
      Browser: "firefox",
      Country: "Canada",
      Data: "2022-03-12",
      time: "10:30pm",
      ip: "192-1411-2"
    },
    {
      compaignName: "Holiday",
      Device: "Tablet",
      Browser: "Safari",
      Country: "UK",
      Data: "2021-05-11",
      time: "09:12pm",
      ip: "192-1583-2"
    },
    {
      compaignName: "New Product Launch",
      Device: "Mobile",
      Browser: "Chrome",
      Country: "Austrailia",
      Data: "2019-05-12",
      time: "08:10pm",
      ip: "192-1783-2"
    }
  ]
  return (
    <div className='w-full'>
      <h1 className='text-2xl font-bold mt-1'>Welcome to Dishboard</h1>
      <div className='w-full py-4 flex flex-col gap-6'>
        <div className='w-full flex flex-wrap gap-1'>
          {
            clicksItem.map((click) => {
              return (
                <div className='lg:w-[16%] sm:w-[32%] w-[48%] flex flex-col p-3 rounded-sm gap-2 bg-[#d6d6c2]'>
                  <p className='text-[12px]'>{click.categary}</p>
                  <p className='text-[13px] font-bold'>{click.number}</p>
                </div>
              )
            })

          }

        </div>


        <div className='flex flex-col gap-2'>
          <p className='font-bold'>Clicks per Day</p>
          <div className='flex gap-2'>
            <p className='text-[11px] p-1 bg-[#e0e0d1] rounded-sm'>Last 7 Days</p>
            <p className='text-[11px] p-1 bg-[#e0e0d1] rounded-sm'>All Compaigns</p>
          </div>
        </div>

        <div className='flex flex-col gap-1'>
          <p className='text-[11px]'>Clicks per Day</p>
          <p className='font-bold text-[15px]'>120</p>
        </div>

        <div className='w-full h-[324px] flex flex-col gap-1 mb-4'>
          <p className='text-[12px]'>Last 7 Days</p>
        <Line className='w-full'
        data={{
              labels: graphData.map((singleData)=> singleData.days),
              datasets: [
                {
                  label: "Clicks",
                  data: graphData.map((data)=> data.clicks),
                  backgroundColor: "#002db3",
                  borderColor : "#999999"
                }
              ]

        }}

        options={{
          elements:{
            line:{
              tension: 0.5
            },
          },
          plugins:{
            title:{
              text : "Weekly Report",
            },
          },
        }}
        />

        </div>

        <div className='w-full flex flex-col gap-2 my-4'>
          <p className='font-bold text-[12px]'>Click Data</p>

          <div className='w-full px-1 py-1 bg-[#e0e0d1] flex'>
            <div className='sm:w-[5%] w-[9%] flex justify-center rounded-sm items-center'>
              <i class="fa-solid fa-magnifying-glass w-2"></i>
            </div>
            <input type="text" className="w-[90%] outline-none border-none text-[13px] py-1" placeholder='Search data here' />
          </div>

          <p className='text-[12px] px-2 py-1 bg-[#e0e0d1] w-29 flex justify-center items-center'>Compaign Name</p>
          <p className='font-bold text-[12px] px-2 py-1 bg-[#e0e0d1] self-end'>Export CV</p>

          <div className='w-full'>
            <table className='w-full'>
              <thead className='w-full'>
                <th className='sm:text-[14px] text-[12px] text-black  border border-0 py-2 px-2 text-left'>Campaign Name</th>
                <th className='sm:text-[14px] text-[12px] text-black  border border-0 py-2 px-2 text-left'>Device</th>
                <th className='sm:text-[14px] text-[12px] text-black  border border-0 py-2 px-2 text-left'>Browser</th>
                <th className='sm:text-[14px] text-[12px] text-black  border border-0 py-2 px-2 text-left'>Country</th>
                <th className='sm:text-[14px] text-[12px] text-black  border border-0 py-2 px-2 text-left'>Data</th>
                <th className='sm:text-[14px] text-[12px] text-black  border border-0 py-2 px-2 text-left'>Time</th>
                <th className='sm:text-[14px] text-[12px] text-black  border border-0 py-2 px-2 text-left'>IP</th>
              </thead>
              {
                tableData.map((singleData) => {
                  return (
                    <tbody className='w-full'>
                      <td className='sm:text-[14px] text-[12px] text-black border border-0 py-2 px-2'>{singleData.compaignName}</td>
                      <td className='sm:text-[14px] text-[12px] text-black border border-0 py-2 px-2'>{singleData.Device}</td>
                      <td className='sm:text-[14px] text-[12px] text-black border border-0 py-2 px-2'>{singleData.Browser}</td>
                      <td className='sm:text-[14px] text-[12px] text-black border border-0 py-2 px-2'>{singleData.Country}</td>
                      <td className='sm:text-[14px] text-[12px] text-black border border-0 py-2 px-2'>{singleData.Data}</td>
                      <td className='sm:text-[14px] text-[12px] text-black border border-0 py-2 px-2'>{singleData.time}</td>
                      <td className='sm:text-[14px] text-[12px] text-black border border-0 py-2 px-2'>{singleData.ip}</td>
                    </tbody>
                  )
                })

              }

            </table>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Dishboard
