import React from "react";
import { useCart } from "../Cart/CartProvider";
import { NavLink } from "react-router-dom";
import { ShoppingCart } from 'lucide-react';
import logo from "../assets/logo.png"
import { CircleUserRound } from "lucide-react";
import headerstyle from "./Header.module.css"
export default function Header() {
  const { cartCount } = useCart();
  return (
    <>
    <header  className={headerstyle.header}> 
      <figure><img src={logo} alt="" width={150} /></figure>
      
      <ul className={headerstyle.navbar}>
        <li>
          <NavLink to="/homepage" className={headerstyle.links}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/data" className={headerstyle.links}>Products</NavLink>
        </li>
        <li>
          <NavLink to="/about" className={headerstyle.links}>About</NavLink>
        </li>
        <li>
          <NavLink to="/login" className={headerstyle.links}>
            
           <CircleUserRound />
             
          </NavLink>
        </li>
        <li>
          <NavLink to="/cartpage" className={`${headerstyle.links } ${headerstyle.carticon}`}> 
  <div style={{position:"relative"}} ><ShoppingCart /> {cartCount > 0 && (
          <span className={headerstyle.cartbadge}>{cartCount}</span>
        )} </div>
          </NavLink>
        </li>
      </ul>
    </header></>
  );
}



