import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaBars, FaTimes, FaUser } from 'react-icons/fa' // 1. Imported FaUser icon
import './Navbar.css'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/" onClick={closeMenu}>
            Finora<span>Reach</span>
          </Link>
        </div>
        
        <button className="navbar-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <li><Link to="/hotel-details" onClick={closeMenu}>About Hotel</Link></li>
          <li><Link to="/rooms" onClick={closeMenu}>Rooms</Link></li>
          <li><Link to="/contact-us" onClick={closeMenu}>Contact</Link></li>
        </ul>
        
        <div className="navbar-actions">
          {/* 2. Added the Profile Button here */}
          <button 
            className="btn-profile" 
            onClick={() => navigate('/profile')}
            title="Go to Profile"
          >
            <FaUser />
          </button>

          <button 
            className="btn-book" 
            onClick={() => navigate('/')}
          >
            Book Now
          </button>
          
          <button 
            className="btn-login" 
            onClick={() => navigate('/login')}
          >
            Login
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar