import React from 'react'
import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <div className='flex flex-row gap-4'>
      <NavLink to="/">
        Home
      </NavLink>

      <NavLink to="/Pastes">
        Pastes
      </NavLink>
      
    </div>
  )
}

export default NavBar
