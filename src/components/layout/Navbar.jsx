import { useState } from 'react';
import { Link } from 'react-router-dom';
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Left side - Company Logo */}
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-4">
              <div className="h-11 w-14  rounded-lg flex items-center justify-center">
                <Link to="/">
                <img src="/Home/logo.webp" alt="" />
                </Link>
              </div>
              {/* <span className="text-white font-semibold text-xl">Logo</span> */}
            </div>
            
            {/* Desktop Navigation Links */}
            <div className="hidden md:flex space-x-16 text-xl text-semibold ml-20">
              <Link to="/" className="text-white hover:text-gray-200 transition-colors">Home</Link>
              <Link to="/services" className="text-white hover:text-gray-200 transition-colors">Service</Link>
              <Link to="/contact" className="text-white hover:text-gray-200 transition-colors">Contact</Link>
            </div>
          </div>

          {/* Right side - Navigation items */}
          {/* <div className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-white hover:text-gray-200 transition-colors">Login</a>
            <button className="bg-blue-900 hover:bg-blue-900/90 cursor-pointer text-white font-medium px-4 py-2 rounded-full transition-colors">
              Sign Up
            </button>
          </div> */}

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/80 backdrop-blur-md rounded-lg mt-2 py-4">
            <div className="flex flex-col space-y-4 px-4 ">
              <a href="/" className="text-white hover:text-gray-200 transition-colors">Home</a>
              <a href="/services" className="text-white hover:text-gray-200 transition-colors">Services</a>
              <a href="/contact" className="text-white hover:text-gray-200 transition-colors">Contact</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}