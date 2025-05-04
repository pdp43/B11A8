import React from 'react'

function Banner() {
  return (
    <div className='bg-[#EFEFEF]'>
        <div className='w-[95%] mx-auto bg-gradient-to-b from-white/0 to-white border-3 border-white rounded-2xl px-[160px] py-[64px]
    flex flex-col justify-center items-center  mt-3'>
        <h3 className='text-[#0F0F0F] sm:text-[48px] text-2xl  text-center font-extrabold '>Dependable Care, Backed by Trusted Professionals.</h3>
        <p className='text-base text-[#0F0F0F] lg:w-[1009px] text-center font-medium opacity-[80%] mt-4 mb-[24px]'>
            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
        <div className='flex items-center gap-4'>
            <input type="text" placeholder='Search any doctor' 
            className='px-[18px] py-[16px] md:w-[600px] border border-[#D1D5DB] rounded-full text-gray-700'/>
            <button className='bg-[#176AE5] text-white font-bold sm:text-xl md:base px-[30px] py-[13px] rounded-full cursor-pointer hover:bg-white hover:border-2 hover:border-[#176AE5] hover:text-[#176AE5] duration-200'> 
                Search Now 
            </button>
        </div>
        <div className='mt-[24px] flex lg:flex-row flex-col gap-[24px]'>
              <img src="/images/banner-img-1.png" alt="" className='w-[578px] rounded-3xl'/>
              <img src="/images/doctors.png" alt="" className='w-[578px] rounded-3xl'/>
              
        </div>
    </div>
    </div>
  )
}

export default Banner