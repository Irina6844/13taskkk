import React from 'react'
import { NavLink } from 'react-router-dom'
import "./Nav.css"

const Nav = () => {
  return (
    <div>
      <nav>
        <div className="container">
          <div className="navLinks">
            <NavLink to='/'> Home</NavLink>
            <NavLink to='/todos'> Todos</NavLink>
            <NavLink to='/posts'> Posts</NavLink>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Nav
