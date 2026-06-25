import React from 'react'
import { Sparkle } from 'lucide-react'
import DashboardCard from './DashboardCard'
import {Data} from './Data'
import Dashboardcontent from './dashboardcontent'
function Sidebar() {
    
const sidebarItems = Data.menu

    return (
        <div className='background p-4 w-full h-screen '>
            {/* logo section */}
            <div className='flex gap-4 border-b border-slate-400 pb-4'>
                <div className='flex flex-col p-4 w-fit bg-gradient-to-br from-blue-500 via-indigo-500 to-blue-700 rounded-xl shadow-2xl'>
                    <Sparkle className='text-amber-50 text-xl h-4 w-4' />
                </div>
                <div className='flex flex-col leading-'>
                    <h1 className='redmi:flex hidden md:text-2xl text-xl font-medium text-amber-50'>NexusFlow</h1>
                    <p className='redmi:flex hidden md:flex  text-[12px] text-slate-400'>PREMIUM SUITE</p>
                </div>

            </div>
            {/* logo section */}
{sidebarItems.map((item,idx)=>{
    return <DashboardCard
     key={idx}
     title={item.title}
     icon={item.icon}
    />
})}
           
{/* content */}
<div>
</div>
 </div>
    )
}

export default Sidebar