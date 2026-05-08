import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function navbar() {
  return (
    <nav className="navbar">
      
      <div className="navbar-logo">
        <Link to="/" className="logo-text">
          Portfolio
        </Link>
      </div>

      
      <ul className="navbar-links">
        <li>
          <Link to="/" className="nav-link active-link">
            Home
          </Link>
        </li>

        <li>
          <Link to="/about" className="nav-link">
            About
          </Link>
        </li>

        <li>
          <Link to="/projects" className="nav-link">
            Projects
          </Link>
        </li>

        <li>
          <Link to="/contact" className="nav-link">
            Contact
          </Link>
        </li>

        <li>
          <Link to="/admin/login" className="admin-btn">
            Admin
          </Link>
        </li>
      </ul>
    </nav>
  )

}

export default navbar;