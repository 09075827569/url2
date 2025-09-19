import React from 'react'
import logoIcon from "../../assets/Logo.svg"
import downArrow from "../../assets/chevron-down.svg"
// import menuIcon from "../../assets/menu.svg"  // ✅ hamburger icon
import Button from '../Button'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="flex justify-center">
      <div className="flex justify-between pt-[10px] md:w-[95%] lg:w-[90%] items-center">
        
        {/* Logo */}
        <img src={logoIcon} alt="Logo" />

        {/* Hamburger (mobile only) */}
        <span id="menu" className="sm:hidden">
          {/* <img src={menuIcon} alt="menu" /> */}
        </span>

        {/* Main Nav (desktop) */}
        <ul className="hidden md:flex gap-[40px] w-[100px] mr-[100px]">
          <li>
           <a href="#urls">URL</a>
          </li>
          <li>
            <a href="#features" className="flex items-center gap-[5px]">
              Features <img src={downArrow} alt="expand" />
            </a>
          </li>
          <li>
               <a href="#pricing">Pricing</a>
          </li>
          <li>
            <Link to="/analytics">Analytics</Link>
          </li>
          <li>
            <Link to="/faq">FAQ</Link>
          </li>
        </ul>

        {/* Right side */}
        <div className="hidden md:flex gap-[40px] items-center">
          <Link to="/login">Log in</Link>
          <Button text="Try for free" width="" href="/try" />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
