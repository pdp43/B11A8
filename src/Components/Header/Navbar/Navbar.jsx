import React from 'react'
import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className=" navbar  flex justify-between py-5 md:px-[160px] px-4 w-full bg-[#EFEFEF] ">
  <div className="navbar-start">
    {/* small device */}
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost mr-2 text-black border border-gray-600 hover:bg-gray-400 lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       <NavLink to="/" className={({ isActive }) => isActive ? "bg-blue-600" : ""}>Home</NavLink>
       <NavLink to="/booking" className={({ isActive }) => isActive ? "bg-blue-600" : ""}>My-Bookings</NavLink>
       <NavLink to="/blog" className={({ isActive }) => isActive ? "bg-blue-600" : ""}>Blogs</NavLink>
       <NavLink to="*" className={({ isActive }) => isActive ? "bg-blue-600" : ""}>Contact Us</NavLink>
      </ul>
    </div>
   
    {/* logo */}
    <div className='flex items-center gap-4 cursor-pointer'>
     <img src="/images/logo.png" alt="" className='w-[48px]'/>
    <h3 className='text-[#0F0F0F] text-3xl font-extrabold '>DocTalk</h3>
    </div>
  </div>
  <div className="navbar-center hidden lg:flex">
  <div
        className="flex justify-center items-center gap-[48px] text-[#0F0F0F]/[70%] font-medium text-lg ">
       <NavLink to="/" className={({ isActive }) => isActive ? "bg-[#176AE5] text-white font-md text-lg px-[30px] py-[15px] rounded-full cursor-pointer" : "hover:bg-white hover:border-2 hover:p-3 hover:rounded-full hover:border-[#176AE5] hover:text-[#176AE5] duration-200"}>Home</NavLink>
       <NavLink to="/booking" className={({ isActive }) => isActive ? "bg-[#176AE5] text-white font-md text-lg px-[30px] py-[15px] rounded-full cursor-pointer" : "hover:bg-white hover:border-2 hover:p-3 hover:rounded-full hover:border-[#176AE5] hover:text-[#176AE5] duration-200" }>My-Bookings</NavLink>
       <NavLink to="/blog" className={({ isActive }) => isActive ? "bg-[#176AE5] text-white font-md text-lg px-[30px] py-[15px] rounded-full cursor-pointer" : "hover:bg-white hover:border-2 hover:p-3 hover:rounded-full hover:border-[#176AE5] hover:text-[#176AE5] duration-200" }>Blogs</NavLink>
       <NavLink to="*" className={({ isActive }) => isActive ? "bg-[#176AE5] text-white font-md text-lg px-[30px] py-[15px] rounded-full cursor-pointer" : "hover:bg-white hover:border-2 hover:p-3 hover:rounded-full hover:border-[#176AE5] hover:text-[#176AE5] duration-200" }>Contact Us</NavLink>
      </div>
  </div>
  <div className="navbar-end">
  {/* button */}
   <button className='bg-[#176AE5] text-white font-bold text-xl px-[30px] py-[15px] rounded-full cursor-pointer hover:bg-white hover:border-2 hover:border-[#176AE5] hover:text-[#176AE5] duration-200'>
    Emergency
  </button>
  </div>
</nav>
  )
}

export default Navbar