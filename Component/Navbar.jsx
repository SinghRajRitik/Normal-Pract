import React from 'react'
import { HiOutlineSearch } from "react-icons/hi"
import { HiOutlineSun } from 'react-icons/hi'
import { BsSearch } from 'react-icons/bs'
import { AcademicCapIcon } from '@heroicons/react/24/outline'
const Navbar = () => {
  return (
    <div className='flex justify-center '>
        <div className='m-3 h-10 w-[60%] border border-blue-500 bg-[#BA8C63] center rounded-2xl flex justify-between items-center'>
            <p className=' ml-10 h-7 flex'>
                <AcademicCapIcon className='h-4 w-4 m-1'/>
                Acutus</p>
            
            <div className="relative w-[40%]">
          <BsSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-3 py-1  hover:bg-emerald-700 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
            
            <HiOutlineSun className=' text-white hover:text-black mr-10'/>

    </div>
    </div>
    
  )
}

export default Navbar
