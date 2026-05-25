import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-(--surface-low) border-t border-(--outline-variant)/20 py-3 mt-auto mx-auto">
    <div className="max-w-7xl h-10 px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-6">
        <span className="text-sm text-neutral-500">© 2024 SecureSanctuary</span>
        <Link
          to="/support"
          className="text-sm text-neutral-500 hover:text-primary transition-colors"
        >
          Help Center
        </Link>
        <Link
          to="/support"
          className="text-sm text-(--on-surface-variant) hover:text-primary transition-colors"
        >
          Contact Support
        </Link>
      </div>
    </div>
  </footer>
);

export default Footer;
