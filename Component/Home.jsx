import React from 'react'
import Card from './Card'
import Navbar from './Navbar'

const Home = () => {
  return (
    <>
    <div className='h-screen w-screen bg-amber-100 flex  flex-col '>
      <Navbar/>
      
      <div className='flex flex-1 justify-center items-center'>
        <Card/>
        </div>

    </div>
    </>
  )
}

export default Home