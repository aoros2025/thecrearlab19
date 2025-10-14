'use client';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-100 to-pink-100 p-3">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* === Logo === */}
        <div className="flex items-center space-x-2">
          <img src="/images/CREAR_Logo.png" alt="CREAR Lab logo" className="w-10 h-10" />
          <h1 className="text-lg font-semibold text-gray-800">CREAR Lab</h1>
        </div>

        {/* === Mobile Hamburger === */}
        <button
          className="sm:hidden text-gray-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

        {/* === Desktop Nav Links === */}
        <div className="hidden sm:flex space-x-6 text-gray-800 font-medium">
          <a href="/" className="hover:underline">Home</a>
          <a href="/people" className="hover:underline">People</a>
          <a href="/research" className="hover:underline">Research</a>
          <a href="/community" className="hover:underline">Community</a>
          <a href="/contact" className="hover:underline">Contact</a>
        </div>
      </div>

      {/* === Mobile Menu === */}
      {isOpen && (
        <div className="sm:hidden mt-4 space-y-2 text-center text-gray-800 font-medium">
          <a href="/" className="block hover:underline">Home</a>
          <a href="/people" className="block hover:underline">People</a>
          <a href="/research" className="block hover:underline">Research</a>
          <a href="/community" className="block hover:underline">Community</a>
          <a href="/contact" className="block hover:underline">Contact</a>
        </div>
      )}
    </nav>
  );
}