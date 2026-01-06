import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import "bootstrap-icons/font/bootstrap-icons.css";
import logo from '../assets/logo.png'
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false)
  const { cartItems } = useCart();

  return (
    <div className='flex justify-between px-[10%] w-full py-2.5 items-center relative z-50 bg-white'>
      <h1 className='flex items-baseline text-2xl text-gray-800 uppercase font-medium'>
        <img className='mx-1.5 w-7' src={logo} alt="logo" />Forever
      </h1>

      {/* Desktop Menu */}
      <div className="hidden justify-center items-center gap-2.5 md:flex">
        <NavLink className="flex link p-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-all" to="/">Home</NavLink>
        <NavLink className="flex link p-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-all" to="/kids">Kids</NavLink>
        <NavLink className="flex link p-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-all" to="/mens">Mens</NavLink>
        <NavLink className="flex link p-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-all" to="/women">Women</NavLink>
        <NavLink className="flex link p-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-all" to="/contact">Contact</NavLink>
      </div>

      {/* Cart + Profile + Mobile menu toggle */}
      <div className='flex gap-2.5 text-2xl'>
        {/* Profile */}
        <span className='relative flex group cursor-pointer hover:text-gray-800 text-gray-600'>
          <i className="bi bi-person-circle"></i>
          <span className='absolute options right-[-50%] top-full hidden group-hover:block bg-white rounded p-3.5 w-40 shadow-lg shadow-gray-200'>
            <p className='text-[14px] pb-2'>My Profile</p>
            <p className='text-[14px] pb-2'>Orders</p>
            <p className='text-[14px] pb-2'>Log In</p>
          </span>
        </span>

        {/* Cart Button */}
        <Link to="/cart" className="relative">
      <i className="bi bi-cart text-2xl text-gray-600 hover:text-gray-800"></i>
      {cartItems.length > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
          {cartItems.length}
        </span>
      )}
    </Link>

        {/* Mobile Menu Toggle */}
        <span onClick={() => setShowMenu(!showMenu)} className='flex md:hidden cursor-pointer hover:text-gray-800 text-gray-600'>
          <i className="bi bi-list"></i>
        </span>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full h-full top-0 bg-white right-0 bottom-0 p-5 ${showMenu ? 'block' : 'hidden'}`}>
       <div className={`bg-white`}>
        <span onClick={() => setShowMenu(false)} className='flex ml-auto text-2xs text-gray-500 mb-3.5 cursor-pointer'>
          <i className="bi bi-chevron-left"></i> Back
        </span>
        <NavLink onClick={() => setShowMenu(false)} className='flex my-2.5 border-b border-gray-300 link p-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-all' to="/">Home</NavLink>
        <NavLink onClick={() => setShowMenu(false)} className='flex my-2.5 border-b border-gray-300 link p-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-all' to="/kids">Kids</NavLink>
        <NavLink onClick={() => setShowMenu(false)} className='flex my-2.5 border-b border-gray-300 link p-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-all' to="/mens">Mens</NavLink>
        <NavLink onClick={() => setShowMenu(false)} className='flex my-2.5 border-b border-gray-300 link p-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-all' to="/women">Women</NavLink>
        <NavLink onClick={() => setShowMenu(false)} className='flex my-2.5 border-b border-gray-300 link p-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-all' to="/contact">Contact</NavLink>
       </div>
        
      </div>
    </div>
  )
}

export default Navbar
