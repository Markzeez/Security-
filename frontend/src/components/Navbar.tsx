import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
// import logo from '../../assets/logo.png'; 

const Navbar = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Renew Levy', path: '/renew' },
    { name: 'FAQ', path: '/renew' },
    { name: 'Support', path: '/support' },
  ];

  const isActive = (path: string) =>
    location.pathname === path ? 'text-primary' : 'text-(--on-surface-variant)';

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-10 flex items-center justify-between">

        {/* Logo Image */}
        <Link to="/" className="flex items-center gap-2">
          {/* <img src={logo} alt="Community Logo" className="h-10 w-auto" /> */}
          <span className="font-bold text-lg text-primary hidden sm:block">
            Secure Community
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`${isActive(link.path)} hover:text-primary text-sm font-medium transition`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Admin */}
        <div className="hidden md:block">
          <Link
            to="/admin"
            className="text-sm font-semibold text-primary border-b-2 border-primary"
          >
            {isAdminRoute ? 'Admin Panel' : 'Admin Login'}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-primary font-bold">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-4 bg-white border-t">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium hover:text-primary"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/admin"
            onClick={() => setIsOpen(false)}
            className="block font-semibold text-primary pt-2 border-t"
          >
            {isAdminRoute ? 'Admin Panel' : 'Admin Login'}
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;