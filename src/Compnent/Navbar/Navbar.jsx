import React from 'react'
import logo from '/assets/logo.png'
import ColorSwitcher from '../ColorSwitcher/ColorSwitcher'
import './Navbar.css'
import { FaShoppingCart, FaUser } from "react-icons/fa";
import Cookies from "js-cookie";


const Navbar = () => {
  function goToAdmin() {
    Cookies.set("isAdmin", "true");
    window.location.reload()
    window.location.href = '/adminDashboard';
  }
  return (
    <div className='navbar'>
        <div className="logo">
         <img src={logo} alt='logo'/>
         <span>ShopEase</span>
        </div>
        <div className="navbar-center">
           <ul>
            <li><a href="index.html" className='active'>Home</a></li>
            <li><a href="index.html">products</a></li>
            <li><a href="index.html">Categores</a></li>
            <li><a href="index.html">About us</a></li>
             <li><a href="index.html">Contact</a></li>
          </ul>
        </div>
        <div className="navbar-right">
          <ColorSwitcher/>
          
        </div>
              {/* Actions */}
      <div className="actions">
          <button onClick={()=>goToAdmin()}>Go To Admin</button>
      </div>
    </div>
  )
}

export default Navbar