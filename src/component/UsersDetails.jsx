import React from 'react'
import UserCard from './UserCard'
import { Data } from './Data'
import Chart from './Chart'
function UsersDetails() {
    const userDetails = Data.userDetails
    return (
        <div className='flex gap-7'>
        <div className='w-1/2 background h-95 ml-8 pb-5 px-6 pt-2 rounded-xl'>
            <div><h1 className='text-base font-medium'>Users Details</h1></div>
            <div className='flex justify-between text-sm mr-6 mt-4 '>
                <h1 className='ml-4'>Account</h1>
                <h1 className='mr-4'>Name</h1>
                <h1>Status</h1>
            </div>
            <div className='h-75 overflow-y-auto scrollbar-none'>
                {userDetails.map((details, idx) => {
                    return <UserCard
                        key={idx}
                        username={details.username}
                        status={details.status}
                    />
                })}

            </div>
        </div>
        <div className='background hover:scale-102 w-9/21 h-95'>
<Chart/>
        </div>
        </div>
    )
}

export default UsersDetails