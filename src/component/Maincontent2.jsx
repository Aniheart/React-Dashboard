import { CircleUserRound } from 'lucide-react'
import React from 'react'

function Maincontent2(props) {
    const Icon = props.icon
  return (
    <div className='hover:scale-102 w-full px-8 my-4'>
       <div className='h-50 rounded-xl p-5 background text-amber-50'>
<div className='inline-flex p-3 rounded-xl text-amber-50 bg-gradient-to-br from-blue-500 to bg-indigo-900'>
        < Icon />
 
    </div>
        <h1 className='text-xl mt-3'>{props.title}</h1>
    <p className='text-3xl font-medium text-bold text-blue-100'>{props.population}</p>
       </div>

    </div>
  )
}

export default Maincontent2