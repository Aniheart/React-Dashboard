import React from 'react'
import Sidebar from './component/Sidebar'
import DashboardCard from './component/DashboardCard'
import Dashboardcontent from './component/Dashboardcontent'

function App() {

    return (
        <div className='flex scrollbar-none'>
            <div>
                <Sidebar/>
            </div>
            <div className='h-screen w-full text-amber-50'>
                <Dashboardcontent />
            </div>
        </div>
    )
}

export default App