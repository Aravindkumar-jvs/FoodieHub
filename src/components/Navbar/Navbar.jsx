import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'


const Navbar = ({setShowLogin}) => {

  const [menu, setMenu] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const {getTotalCartAmount} = useContext(StoreContext);

  return (
    <div className='navbar'>
      <Link to='/'><img src={assets.logo} alt="" className="logo" /></Link>
      <ul className={`navbar-menu ${menuOpen ? "show-menu" : ""}`}>
        <div className="navbar-menu-close" onClick={() => setMenuOpen(false)}>
          <img src={assets.cross_icon} alt="" />
        </div>
        <div className='navbar-menu-links'>
        <Link to='/' onClick={() => {setMenu("home"); setMenuOpen(false)}} className={menu === "home" ? "active" : ""}>Home</Link>
        <a href='#explore-menu' onClick={() => {setMenu("menu"); setMenuOpen(false)}} className={menu === "menu" ? "active" : ""}>Menu</a>
        <a href='#app-download' onClick={() => {setMenu("mobile app"); setMenuOpen(false)}} className={menu === "mobile app" ? "active" : ""}>Mobile App</a>
        <a href='#footer' onClick={() => {setMenu("contact us"); setMenuOpen(false)}} className={menu === "contact us" ? "active" : ""}>Contact Us</a>
        </div>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        <button onClick={() => setShowLogin(true)}>sign in</button>
        <div className="navbar-menu-toggle" onClick={() => setMenuOpen(true)}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
              </div>
    </div>
  )
}

export default Navbar