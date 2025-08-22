import React from 'react'
import { ShoppingCartIcon } from '@heroicons/react/24/outline';




const Card = () => {
  return (
    <div className='h-[45%] w-[40%] bg-white rounded-2xl shadow-sm shadow-emerald-100 flex'>
            <img src="/coffe2.jpg" alt="coffe mug" className='h-full w-[50%] rounded-l-2xl' />
        <div className='flex flex-col mx-5 flex-1'>
            <p className='text-sm text-gray-600 mt-5'>C O F F E E &nbsp;&nbsp; M U G</p>
            <p className='text-2xl text-bold mt-1 font-primary font-medium'>White Coffee Mug </p>
            <p className='text-xs font-primary text-gray-600'>Coffee mugs are designed to express emotions.There are acclaimed for their amazing designs & superior quality.</p>
            <p className='mt-1 text-2xl font-primary text-emerald-900'> ₹149 <span className='text-xs text-gray-600'><strike>₹230</strike></span></p>
            <button className='mt-1 h-10 bg-emerald-700 rounded-2xl text-white hover:scale-105'> Add to cart</button>
            
        </div>

    </div>
  )
}

export default Card