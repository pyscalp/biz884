import { NavLink } from 'react-router-dom';
import { socialLinks, navLinks } from '../utils/data';

function Footer() {
  return (
    <footer className="bg-dark text-light py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-heading font-extrabold text-primary mb-4">Seblak Sangar</h3>
          <p className="text-sm">
            Rasakan sensasi pedas menggila dengan Seblak Sangar! Perpaduan sempurna rempah pilihan dan level pedas sesuai seleramu.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="text-center md:text-left">
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className="text-light hover:text-primary transition-colors duration-200 text-sm"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media */}
        <div className="text-center md:text-left">
          <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
          <div className="flex justify-center md:justify-start space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-light hover:text-primary transition-colors duration-200"
                aria-label={social.name}
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Seblak Sangar. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;