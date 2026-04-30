import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Payments', path: '/residents' },
    { name: 'Renew Levy', path: '/renew' },
    { name: 'Security', path: '/#security' },
    { name: 'Support', path: '/#support' },
  ];

  const isActive = (path: string) =>
    location.pathname === path ? 'text-[var(--primary)]' : 'text-[var(--on-surface-variant)]';

  return (
    <nav className="sticky top-0 z-50 glass border-b border-[var(--outline-variant)]/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span
            className="text-[var(--primary)] font-bold text-lg md:text-xl"
            style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.03em' }}
          >
            SecureSanctuary
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`${isActive(link.path)} hover:text-[var(--primary)] text-sm font-medium transition-colors`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Admin Button */}
        <div className="hidden md:block">
          <Link
            to="/admin"
            className="text-sm font-semibold text-[var(--primary)] border-b-2 border-[var(--primary)] pb-0.5 hover:opacity-80 transition-opacity"
          >
            {isAdminRoute ? 'Admin Panel' : 'Admin Login'}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[var(--primary)]"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-4 bg-[var(--surface)] border-t border-[var(--outline-variant)]/20">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block ${isActive(link.path)} hover:text-[var(--primary)] text-base font-medium`}
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/admin"
            onClick={() => setIsOpen(false)}
            className="block text-base font-semibold text-[var(--primary)] pt-2 border-t border-[var(--outline-variant)]/20"
          >
            {isAdminRoute ? 'Admin Panel' : 'Admin Login'}
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;