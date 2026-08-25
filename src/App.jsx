import { useState } from 'react';
import './App.css';
import logo from './assets/react.svg';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="w-full h-full absolute bg-linear-to-r from-blue-400 to-emerald-400">
      <header className="relative flex justify-between items-center text-black py-6 px-8 md:px-32 bg-white drop-shadow-md">

        {/* Logo */}
        <a href="#">
          <img
            src={logo}
            alt="Logo"
            className="hover:scale-105 transition-all"
          />
        </a>

        {/* Desktop Navbar */}
        <ul className="hidden md:flex items-center gap-12 font-semibold text-base">
          <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
            Home
          </li>
          <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
            Products
          </li>
          <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
            Explore
          </li>
          <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
            Contact
          </li>
        </ul>

        {/* Desktop Search */}
        <div className="relative hidden md:flex items-center gap-3 justify-center">
          <i className="bx bx-search absolute left-3 text-2xl text-gray-500"></i>

          <input
            type="text"
            placeholder="Search..."
            className="py-2 pl-10 rounded-xl border-2 border-blue-300 focus:bg-slate-100 focus:outline-sky-500"
          />
        </div>

        {/* Mobile Menu Button */}
        <i
          className="bx bx-menu block text-5xl cursor-pointer md:!hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        ></i>

        {/* Mobile Navbar */}
        <div
          className={`absolute top-full left-0 w-full bg-white flex flex-col items-center font-semibold text-lg md:!hidden transition-all duration-300 ${isMenuOpen
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-2"
            }`}
        >
          <li className="list-none w-full text-center p-4 hover:bg-sky-400 hover:text-white transition-all cursor-pointer">
            Home
          </li>

          <li className="list-none w-full text-center p-4 hover:bg-sky-400 hover:text-white transition-all cursor-pointer">
            Products
          </li>

          <li className="list-none w-full text-center p-4 hover:bg-sky-400 hover:text-white transition-all cursor-pointer">
            Explore
          </li>

          <li className="list-none w-full text-center p-4 hover:bg-sky-400 hover:text-white transition-all cursor-pointer">
            Contact
          </li>
        </div>

      </header>
    </div>
  );
}

export default App;