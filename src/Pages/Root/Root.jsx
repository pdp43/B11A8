import React, { Suspense } from 'react'
import Navbar from '../../Components/Header/Navbar/Navbar'
import { Outlet } from 'react-router'
import Footer from '../../Components/Footer/Footer'
import { Loader } from '../../Components/Loader/Loader'
import { ToastContainer } from 'react-toastify';
function Root() {
  return (
    <div className='bg-[#EFEFEF] '>
      <ToastContainer />
        <Navbar/>
        <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
        <Footer/>
    </div>
  )
}

export default Root