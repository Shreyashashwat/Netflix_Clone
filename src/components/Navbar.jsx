import React, { useEffect } from 'react'
import './Navbar.css'
import logo  from '../../netflix-assets/logo.png'
import searchicon from '../../netflix-assets/search_icon.svg'
import bell_icon from '../../netflix-assets/bell_icon.svg'
import profile_icon from '../../netflix-assets/profile_img.png'
import caret_icon from '../../netflix-assets/caret_icon.svg'
import { Link, useNavigate } from 'react-router-dom'
import { useRef } from 'react'
import { logout } from '../firebase'
const Navbar = () => {
  const navigate=useNavigate();
  const navRef=useRef();
  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      if(window.scrollY>80){
        navRef.current.classList.add('nav-dark')
      }
      else{
        navRef.current.classList.remove('nav-dark')

      }
    })
  })
  return (
    
<div ref={navRef} className='navbar'>
    <div className="navbar-left">
        <img src={logo} alt="" />
        <ul>
            <li>Home</li>
            <li>TV Shows</li>
            <li>Movies</li>
            <li>New & Popular</li>
            <li>My List</li>
            <li>Browse by Language</li>
        </ul>
    </div>  
    <div className='navbar-right'>
            <img src={searchicon} alt=""  />
            <p>Children</p>
            <img src={bell_icon} alt="" />
            <div className="navbar-profile">
                <img src={profile_icon} alt="" />
                <img src={caret_icon} alt=""  className='icon'/>
                <div className="navbar-dropdown">
                <p onClick={()=>{
                  logout()
                }}>Sign Out</p>
            </div>
            </div>
            
    </div>
        
    
</div>
  )
}

export default Navbar
