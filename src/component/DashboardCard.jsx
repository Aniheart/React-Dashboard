import React from 'react'
import { Sparkle } from 'lucide-react'
function DashboardCard(props) {
  const Icon = props.icon
  return (
    <div >
        
         <div className="flex mt-5 items-center md:gap-5 gap-3 redmi:p-3 p-2 w-full h-fit
  bg-gradient-to-br from-blue-300/20 via-pink-300/20 to-indigo-500/20
  backdrop-blur-xl
  border border-white/20 
  rounded-xl
  shadow-2xl
  hover:scale-110
  "
            >
                <div className='flex flex-col p-2 w-fit bg-gradient-to-br from-blue-500 via-indigo-500 to-blue-600 rounded-xl shadow-2xl'>
                    <Icon className='text-amber-50 text-xl' />
                </div>
                <h1 className='redmi:flex hidden text-amber-50 font-medium md:text-[18px] text-[15px] '>{props.title}</h1>
            </div>
    </div>
  )
}

export default DashboardCard