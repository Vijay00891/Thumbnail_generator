
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Generate', path: '/generate' },
    { name: 'Gallery', path: '/gallery' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="glass-dark px-8 py-3 rounded-full flex items-center gap-8 shadow-2xl">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-lg group-hover:rotate-12 transition-transform duration-300"></div>
          <span className="font-heading font-bold text-xl tracking-tighter">Thumb<span className="text-purple-400">AI</span></span>
        </Link>
        <div className="h-4 w-[1px] bg-white/10"></div>
        <div className="flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-medium transition-all duration-300 hover:text-purple-400 ${
                location.pathname === item.path ? 'text-purple-400' : 'text-white/60'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
