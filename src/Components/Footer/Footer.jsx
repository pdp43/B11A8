import React from 'react'
import { NavLink } from "react-router";

function Footer() {
  return (
    <footer className='sm:py-[100px] py-10 bg-white flex flex-col justify-center items-center gap-[32px] mt-[80px] '>
      {/* logo */}
      <div className='flex items-center gap-4'>
            <img src="/images/logo.png" alt="" className='w-[48px]'/>
            <h3 className='text-[#0F0F0F] text-3xl font-extrabold '>DocTalk</h3>
        </div>
         {/* Menu */}
         <div className='flex justify-center items-center gap-[48px] text-[#0F0F0F]/[70%] 
         font-medium text-lg pb-[32px] border-b border-b-[#0F0F0F]/[20%] w-[1061px]'>
        <NavLink to="/" className={({ isActive }) => isActive ? "bg-[#176AE5] text-white font-md text-lg px-[30px] py-[15px] rounded-full cursor-pointer" : "hover:bg-white hover:border-2 hover:p-3 hover:rounded-full hover:border-[#176AE5] hover:text-[#176AE5] duration-200" }>Home</NavLink>
        <NavLink to="/booking" className={({ isActive }) => isActive ? "bg-[#176AE5] text-white font-md text-lg px-[30px] py-[15px] rounded-full cursor-pointer" : "hover:bg-white hover:border-2 hover:p-3 hover:rounded-full hover:border-[#176AE5] hover:text-[#176AE5] duration-200" }>My-Bookings</NavLink>
        <NavLink to="/blog" className={({ isActive }) => isActive ? "bg-[#176AE5] text-white font-md text-lg px-[30px] py-[15px] rounded-full cursor-pointer" : "hover:bg-white hover:border-2 hover:p-3 hover:rounded-full hover:border-[#176AE5] hover:text-[#176AE5] duration-200" }>Blogs</NavLink>
        <NavLink to="*" className={({ isActive }) => isActive ? "bg-[#176AE5] text-white font-md text-lg px-[30px] py-[15px] rounded-full cursor-pointer" : "hover:bg-white hover:border-2 hover:p-3 hover:rounded-full hover:border-[#176AE5] hover:text-[#176AE5] duration-200" }>Contact Us</NavLink>
        </div>
        {/* social */}
       <div >
        <ul className="mt-[32px] flex justify-center items-center gap-[24px]">
        <li><a href="https://www.facebook.com/share/16aaR3bJj6/"><img src="/images/facebook.png" alt="" className="w-[30px]"/></a></li>
         <li><a href="https://github.com/pdp43"><img src="/images/github.png" alt="" className="w-[30px]"/></a></li>
         <li><a href="https://www.linkedin.com/in/proyash-das-bb667b267/"><img src="/images/linkedIn.png" alt="" className="w-[30px]"/></a></li>
         <li><a href="https://www.instagram.com/proyash_polash?igsh=bHN5Zml4czFjcGR1"><img src="/images/instagram.png" alt="" className="w-[30px]"/></a></li>
        </ul>
       </div>
    </footer>
  )
}

export default Footer