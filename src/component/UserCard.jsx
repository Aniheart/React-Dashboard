import React from 'react'
import { CircleUserRound } from 'lucide-react'
function UserCard(props) {
  return (
    <div className=' hover:scale-95 Databackground mt-1 flex justify-between px-5 py-2'>
<div><CircleUserRound size={30}/></div>
<h2 className=''>{props.username}</h2>
<p> {props.status}</p>
</div>
  )
}

export default UserCard