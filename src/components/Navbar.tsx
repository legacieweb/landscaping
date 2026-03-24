import { useState, useEffect } from 'react';
import { Leaf, Menu, X, Phone, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { 
      name: 'Company', 
      href: '#',
      dropdown: [
        { name: 'About Us', href: '/about' },
        { name: 'Our Team', href: '/team' },
        { name: 'Sustainability', href: '/sustainability' },
        { name: 'Testimonials', href: '/testimonials' },
        { name: 'Careers', path: '/careers' },
      ]
    },
    { 
      name: 'Services', 
      href: '#',
      dropdown: [
        { name: 'Landscape Design', href: '/services/design' },
        { name: 'Garden Installation', href: '/services/garden' },
        { name: 'Hardscaping', href: '/services/hardscaping' },
        { name: 'Lawn Maintenance', href: '/services/lawn' },
        { name: 'Irrigation Systems', href: '/services/irrigation' },
      ]
    },
    { name: 'Portfolio', href: '/#portfolio' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <Leaf className={`h-8 w-8 transition-colors ${scrolled ? 'text-brand-primary' : 'text-brand-accent'}`} />
            <span className={`text-2xl font-black tracking-tighter transition-colors ${scrolled ? 'text-brand-primary' : 'text-white'}`}>
              GreenLeaf
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group/nav"
              >
                <Link
                  to={link.href}
                  className={`font-bold transition-all flex items-center space-x-1 hover:text-brand-accent ${
                    scrolled ? 'text-gray-700' : 'text-white/90'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.dropdown && <ChevronDown className="h-4 w-4" />}
                </Link>

                {link.dropdown && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-300 transform group-hover/nav:translate-y-0 translate-y-2">
                    <div className="bg-white rounded-3xl shadow-2xl p-6 min-w-[240px] border border-gray-100">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.href || sub.path || '#'}
                          className="block py-3 px-4 text-gray-600 hover:text-brand-primary hover:bg-brand-secondary rounded-xl font-bold transition-all"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Link
              to="/login"
              className={`font-bold transition-all ${
                scrolled ? 'text-gray-700 hover:text-brand-primary' : 'text-white/90 hover:text-white'
              }`}
            >
              Login
            </Link>
            <a
              href="/#contact"
              className="bg-brand-primary text-white px-8 py-3 rounded-full font-black hover:scale-105 transition-all flex items-center space-x-2 shadow-xl shadow-brand-primary/20"
            >
              <Phone className="h-4 w-4" />
              <span>Get Quote</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-gray-700' : 'text-white'}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white shadow-xl overflow-y-auto max-h-screen"
          >
            <div className="px-6 py-8 space-y-4">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.href}
                    className="block text-2xl font-black text-gray-900 hover:text-brand-primary"
                    onClick={() => !link.dropdown && setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="mt-4 ml-4 space-y-3 border-l-2 border-gray-100 pl-4">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.href || sub.path || '#'}
                          className="block text-lg font-bold text-gray-500 hover:text-brand-primary"
                          onClick={() => setIsOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-8">
                <a
                  href="/#contact"
                  className="w-full bg-brand-primary text-white px-8 py-4 rounded-2xl font-black text-center block shadow-xl shadow-brand-primary/20"
                  onClick={() => setIsOpen(false)}
                >
                  Request Free Quote
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
