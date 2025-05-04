import React from 'react'
import Banner from '../../Components/Header/Banner/Banner'
import BestDoctors from '../../Components/BestDoctors/BestDoctors'
import Service from '../../Components/Service/Service'

function Home() {
  return (
   <div>
    <Banner/>
    <BestDoctors/>
    <Service/>
   </div>
  )
}

export default Home