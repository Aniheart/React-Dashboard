import React from 'react'
import {CircleUserRound} from 'lucide-react'
function Navbar() {
  return (
    <div className='flex background mx-8 mt-2 justify-between items-center p-3 px-8 bg-indigo-950'>
        <h1 className='text-xl'><span className='font-bold text-indigo-300 '>Welcome,</span> Aniket</h1>
        <input type="text" placeholder='Search'  className='w-1/2 p-2 rounded-xl placeholder:text-black bg-amber-50'  />
        <div className='flex gap-8 '>
            <CircleUserRound className='h-8 w-8'/>
            <button className='bg-blue-600 px-4 rounded-xl font-medium'>Logout</button>
        </div>
        
    </div>
  )
}

export default Navbar