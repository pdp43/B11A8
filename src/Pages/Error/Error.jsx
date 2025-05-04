import React from 'react'
import Navbar from '../../Components/Header/Navbar/Navbar'
import { Link } from 'react-router'

function Error() {
  return (
    <div className='bg-[#EFEFEF] h-screen'>
        <Navbar></Navbar>
        <div className='flex flex-col justify-center items-center mt-10'>
        <img src="/images/error.jpg" alt="" className='w-[400px] rounded-2xl shadow '/>
        <h3 className='text-2xl text-red-400 font-bold mt-4'>404 Page Not Found</h3>
        <p className='mt-6 font-medium text-black'>Oops! The page you're looking for doesn't exist</p>
        <Link to='/'>
        <button className='bg-[#176AE5] text-white font-bold text-xl px-[30px] py-[15px] mt-5 rounded-md cursor-pointer'>
            Go Back Home
        </button>
        </Link>
    </div>
    </div>
  )
}

export default Error