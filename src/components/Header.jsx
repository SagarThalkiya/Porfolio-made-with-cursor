import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        <div className="nav-brand">
          <h2 className="text-2xl font-bold text-black font-serif">Sagar.</h2>
        </div>
        
        <nav className={`${isMenuOpen ? 'block' : 'hidden'} md:block absolute md:relative top-full left-0 w-full md:w-auto bg-white md:bg-transparent border-t border-gray-100 md:border-0 shadow-lg md:shadow-none transition-all duration-300 ease-in-out`}>
          <ul className="flex flex-col md:flex-row md:space-x-8 space-y-0 md:space-y-0 py-4 md:py-0">
            <li>
              <button 
                onClick={() => scrollToSection('home')} 
                className="block w-full text-left px-6 py-3 md:px-0 md:py-2 text-black hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('about')} 
                className="block w-full text-left px-6 py-3 md:px-0 md:py-2 text-black hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                Services
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('projects')} 
                className="block w-full text-left px-6 py-3 md:px-0 md:py-2 text-black hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                Projects
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="block w-full text-left px-6 py-3 md:px-0 md:py-2 text-black hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                Contact
              </button>
            </li>
          </ul>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="hidden md:block px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-full hover:from-purple-600 hover:to-purple-700 transition-all duration-300 font-medium">
            Hire Me
          </button>
          <button className="p-2 text-black hover:text-purple-600 transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>
          <button className="md:hidden flex flex-col space-y-1 p-2" onClick={toggleMenu}>
            <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
