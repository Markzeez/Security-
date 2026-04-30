import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-[var(--surface-low)] border-t border-[var(--outline-variant)]/20 py-8 mt-auto">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div>
        <span className="font-bold text-[var(--primary)] text-base" style={{ fontFamily: 'Manrope, sans-serif' }}>
          SecureSanctuary
        </span>
        <p className="text-xs text-[var(--on-surface-variant)] mt-0.5">© 2024 SecureSanctuary Portal</p>
      </div>
      <div className="flex items-center gap-6">
        {['Help Center', 'Terms of Service', 'Privacy Policy', 'Contact Support'].map((item) => (
          <Link
            key={item}
            to="#"
            className="text-xs text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
          >
            {item}
          </Link>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
