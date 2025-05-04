import React from 'react'
import CountUp from 'react-countup'

function Service() {
  return (
    <div className='text-center my-[80px] bg-[#EFEFEF] '>
        <h3 className='text-[#0F0F0F] text-4xl font-extrabold '>We Provide Best Medical Services</h3>
        <p className='text-[#0F0F0F] text-base opacity-[80%] mt-4'>
            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. 
        </p>
        <div className='flex sm:flex-row flex-col flex-wrap justify-center items-center gap-[24px] mt-[32px]'>
            <div className='flex flex-col py-[40px] px-[48px] bg-white rounded-2xl items-start w-[302px]'>
                <img src="/images/success-doctor.png" alt="" className='w-[60px]'/>
           <h2 className='text-[#0F0F0F] text-5xl font-extrabold my-4'>
          <CountUp
           start={0}
           end={199}
           duration={3.75}/>+
           </h2>
          <p className='text-[#0F0F0F]/[60%] text-xl  font-semibold'>Total Doctors</p>
            </div>

            <div className='flex flex-col py-[40px] px-[48px] bg-white rounded-2xl items-start  w-[302px]'>
                <img src="/images/success-review.png" alt="" className='w-[60px]'/>
           <h2 className='text-[#0F0F0F] text-5xl font-extrabold my-4'>
          <CountUp
           start={0}
           end={467}
           duration={4.75}/>+
           </h2>
          <p className='text-[#0F0F0F]/[60%] text-xl  font-semibold'>Total Reviews</p>
            </div>

            <div className='flex flex-col py-[40px] px-[48px] bg-white rounded-2xl items-start  w-[302px]'>
                <img src="/images/success-patients.png" alt="" className='w-[60px]'/>
           <h2 className='text-[#0F0F0F] text-5xl font-extrabold my-4'>
          <CountUp
           start={0}
           end={1900}
           duration={5.75}/>+
           </h2>
          <p className='text-[#0F0F0F]/[60%] text-xl  font-semibold '>Patients</p>
            </div>

            <div className='flex flex-col py-[40px] px-[48px] bg-white rounded-2xl items-start  w-[302px]'>
                <img src="/images/success-staffs.png" alt="" className='w-[60px]'/>
           <h2 className='text-[#0F0F0F] text-5xl font-extrabold my-4'>
          <CountUp
           start={0}
           end={300}
           duration={3.75}/>+
           </h2>
          <p className='text-[#0F0F0F]/[60%] text-xl  font-semibold'>Total Stuffs</p>
            </div>
        </div>
    </div>
  )
}

export default Service