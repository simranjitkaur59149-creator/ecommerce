import React from 'react'
import { Instagram } from 'lucide-react';
import { Facebook } from 'lucide-react';
import { Twitter } from 'lucide-react';
 import logo from "../assets/logo.png"
import footerstyle from "./footer.module.css"
import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
<>
<footer> 
   <ul className={footerstyle.footer}>
    <li>
        <h2  className={footerstyle.links}>ShopEase</h2>
    
    </li>
 
    <li>
      <h2  className={footerstyle.links}>Products</h2>
    </li>
    <li>
      <h2  className={footerstyle.links}>About</h2>
    </li>
    <li>
      <h2  className={footerstyle.links}>Account</h2>
    </li></ul><ul className={footerstyle.footer}>
    <li>
        <NavLink to="/homepage" className={footerstyle.links}>Home</NavLink>
    </li>
    <li>
        <NavLink to="/data"   className={footerstyle.links}>All Products</NavLink>
    </li>
    <li>
        <NavLink to="/about"   className={footerstyle.links}>About</NavLink>
    </li>
    <li>
        <NavLink to="/signup"  className={footerstyle.links}>Profile</NavLink>
    </li>
    <li>
        <NavLink to="/"  className={footerstyle.links}>cart</NavLink>
    </li>
    <li>
        <NavLink to="/terms"  className={footerstyle.links}>Term and Conditions</NavLink>
    </li>
    <li>
        <NavLink to="/"  className={footerstyle.links}>Follow us <figure><Instagram /><Facebook /><Twitter /></figure>
</NavLink>
       
    </li>
   </ul>
     {/* <figure> <img src={logo} alt="" width="200" style={{margin:"0"}}/></figure> */}
    
     {/* <p style={{textAlign:"center",textDecoration:"double"}}> CopyRights 2026 ShopEase. All the Rights Reserved</p> */}
</footer> 
</>)
}
