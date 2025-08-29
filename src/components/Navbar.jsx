// src/components/Navbar.jsx

import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4 fixed w-full z-10 top-0">
      <div className="container mx-auto flex justify-between items-center">
        <a href="#about" className="text-white text-2xl font-bold">My Portfolio</a>
        <div className="flex space-x-4">
          <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-300">Men haqimda</a>
          <a href="#projects" className="text-gray-300 hover:text-white transition-colors duration-300">Loyihalar</a>
          <a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-300">Kontakt</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;