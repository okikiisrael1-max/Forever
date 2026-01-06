import React from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-20">
      <div className="px-[10%] py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Logo & About */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <img src={logo} alt="logo" className="w-8" />
            <h1 className="text-xl font-bold">Forever</h1>
          </div>
          <p className="text-gray-400 text-sm">
            Forever is your go-to place for stylish, high-quality clothing for women, men, and kids. We provide fashion that fits every lifestyle.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
          <ul className="flex flex-col gap-2 text-gray-400">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/women" className="hover:text-white transition-colors">Women</Link></li>
            <li><Link to="/mens" className="hover:text-white transition-colors">Men</Link></li>
            <li><Link to="/kids" className="hover:text-white transition-colors">Kids</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Categories</h2>
          <ul className="flex flex-col gap-2 text-gray-400">
            <li><Link to="/women" className="hover:text-white transition-colors">Blouses & Shirts</Link></li>
            <li><Link to="/mens" className="hover:text-white transition-colors">Jackets</Link></li>
            <li><Link to="/kids" className="hover:text-white transition-colors">Hoodies & Sweatshirts</Link></li>
            <li><Link to="/accessories" className="hover:text-white transition-colors">Accessories</Link></li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Contact Us</h2>
          <p className="text-gray-400 text-sm mb-2">
            123 Fashion St, New York, NY 10001
          </p>
          <p className="text-gray-400 text-sm mb-2">
            Email: support@forever.com
          </p>
          <p className="text-gray-400 text-sm mb-4">
            Phone: +1 234 567 890
          </p>
          <div className="flex gap-4 text-gray-400 text-xl">
            <a href="#" className="hover:text-white transition-colors"><i className="bi bi-facebook"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="bi bi-instagram"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="bi bi-twitter"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="bi bi-youtube"></i></a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-gray-800 text-gray-500 text-sm py-4 text-center">
        &copy; {new Date().getFullYear()} Forever. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
