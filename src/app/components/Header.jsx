"use client";

import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full relative">
      <div className="bg-[#b39b5e] text-black text-center py-1 text-sm font-medium">
        August 24 Games and more
      </div>

      <nav className="bg-[#1f1f1f] text-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
          <ul className="hidden md:flex space-x-10 text-sm tracking-widest font-semibold items-center">
            <li className="hover:text-[#b39b5e] cursor-pointer">HOME</li>
            <li className="hover:text-[#b39b5e] cursor-pointer">BREWERY</li>
            <li className="hover:text-[#b39b5e] cursor-pointer">EVENTS</li>
          </ul>

          <ul className="hidden md:flex space-x-10 text-sm tracking-widest font-semibold items-center">
            <li className="hover:text-[#b39b5e] cursor-pointer flex items-center">
              MENU <ChevronDown className="ml-1 w-4 h-4" />
            </li>
            <li className="hover:text-[#b39b5e] cursor-pointer">CONTACT US</li>
            <li>
              <button className="bg-gray-200 text-black px-4 py-2 font-bold hover:bg-gray-300">
                VISIT NOW
              </button>
            </li>
          </ul>

          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="toggle menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <div className="absolute left-1/2 transform -translate-x-1/2 top-[2px] z-30">
          <div
            className="bg-[#ECE5D7] w-[208px] h-[140px] flex items-center justify-center logo-shield"
            aria-hidden
          >
            <img
              src="/logo.png"
              alt="Rabbit's Foot Brewing Logo"
              className="h-[180px] object-contain"
            />
          </div>
        </div>

        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#1f1f1f] text-white flex flex-col items-center space-y-4 py-6 md:hidden z-40">
            <a href="#" className="hover:text-[#b39b5e]">HOME</a>
            <a href="#" className="hover:text-[#b39b5e]">BREWERY</a>
            <a href="#" className="hover:text-[#b39b5e]">EVENTS</a>
            <a href="#" className="hover:text-[#b39b5e] flex items-center">
              MENU <ChevronDown className="ml-1 w-4 h-4" />
            </a>
            <a href="#" className="hover:text-[#b39b5e]">CONTACT US</a>
            <button className="bg-gray-200 text-black px-4 py-2 font-bold hover:bg-gray-300">
              VISIT NOW
            </button>
          </div>
        )}
      </nav>

      <style jsx>{`
        .logo-shield {
          clip-path: polygon(
            0% 0%,
            100% 0%,
            100% 80%,
            50% 100%,
            0% 80%
          );
        }

        @media (max-width: 768px) {
          .logo-shield {
            width: 160px;
            height: 110px;
          }
        }
      `}</style>
    </header>
  );
}
