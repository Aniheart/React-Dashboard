import React from 'react'
import Navbar from './Navbar'
import Maincontent2 from './Maincontent2'
import {Data} from './Data'
import UsersDetails from './UsersDetails'

function Dashboardcontent() {
    const usersData = Data.users
  return (
    <div>
        <Navbar/>
        <div className='w-full flex'>
            {usersData.map((items,idx)=>{
            return <Maincontent2
            key={idx}
            title={items.title}
            icon={items.icon}
            population={items.population}
            />
            })}
        </div>
       <div>
        <UsersDetails/>
       </div>

        
    </div>
  )
}

export default Dashboardcontent