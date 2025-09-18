import React from 'react'
import { Link } from 'react-router-dom'
const Navigation = () => {
  return (
    <div>

      <div className='flex justify-center items-center gap-2'>
      
        <Link to="/">Home</Link>
        <Link to="/signup" >signup</Link>
        <Link to="/login">login</Link>

        </div>
      
    </div>
  )
}

export default Navigation
