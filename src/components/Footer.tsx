import { Leaf, Facebook, Instagram, Twitter, Linkedin, ArrowUp, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0a0f0d] pt-32 pb-12 text-white overflow-hidden">
      {/* Creative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-primary rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-brand-accent/30 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Large Creative CTA */}
        <div className="mb-24 flex flex-col lg:flex-row items-center justify-between gap-12 border-b border-white/10 pb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="max-w-2xl text-center lg:text-left"
          >
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
              Let's craft your <br />
              <span className="text-brand-accent italic font-serif lowercase">dream escape.</span>
            </h2>
            <p className="text-xl text-white/60 font-medium">Ready to transform your property? Join our list of elite clients today.</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/#contact"
              className="px-16 py-8 bg-brand-primary text-white rounded-full font-black text-xl shadow-2xl shadow-brand-primary/40 hover:bg-brand-primary/90 transition-all inline-block group"
            >
              Start Your Project 
              <span className="ml-3 group-hover:ml-5 transition-all inline-block">→</span>
            </Link>
          </motion.div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center space-x-3 mb-8 group">
              <div className="p-3 bg-brand-primary rounded-2xl group-hover:rotate-12 transition-transform duration-500">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <span className="text-4xl font-black tracking-tighter">GreenLeaf</span>
            </Link>
            <p className="text-lg text-white/50 mb-10 leading-relaxed font-medium italic">
              "Architecture is inhabited sculpture. Landscaping is the soul of that sculpture."
            </p>
            <div className="flex space-x-5">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  whileHover={{ y: -5, color: '#d4af37' }}
                  href="#"
                  className="w-12 h-12 flex items-center justify-center bg-white/5 rounded-2xl text-white/60 hover:bg-white/10 transition-all border border-white/5"
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-black text-brand-accent uppercase tracking-[0.3em] mb-10">Company</h4>
            <ul className="space-y-5">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Our Team', path: '/team' },
                { name: 'Sustainability', path: '/sustainability' },
                { name: 'Testimonials', path: '/testimonials' },
                { name: 'Careers', path: '/careers' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-white/60 hover:text-white transition-all font-bold text-lg flex items-center group">
                    <span className="h-[1px] w-0 group-hover:w-4 bg-brand-accent mr-0 group-hover:mr-3 transition-all duration-300"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-black text-brand-accent uppercase tracking-[0.3em] mb-10">Expertise</h4>
            <ul className="space-y-5">
              {[
                { name: 'Design', path: '/services/design' },
                { name: 'Gardens', path: '/services/garden' },
                { name: 'Hardscaping', path: '/services/hardscaping' },
                { name: 'Maintenance', path: '/services/lawn' },
                { name: 'Irrigation', path: '/services/irrigation' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-white/60 hover:text-white transition-all font-bold text-lg flex items-center group">
                    <span className="h-[1px] w-0 group-hover:w-4 bg-brand-accent mr-0 group-hover:mr-3 transition-all duration-300"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-sm font-black text-brand-accent uppercase tracking-[0.3em] mb-10">Connect</h4>
            <div className="space-y-8">
              <div className="flex items-start space-x-4 group">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-brand-primary transition-colors">
                  <MapPin className="h-5 w-5 text-brand-accent group-hover:text-white" />
                </div>
                <div>
                  <p className="text-white font-bold mb-1">Visit Our Studio</p>
                  <p className="text-white/50 text-sm">123 Garden Way, Austin, TX</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 group">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-brand-primary transition-colors">
                  <Mail className="h-5 w-5 text-brand-accent group-hover:text-white" />
                </div>
                <div>
                  <p className="text-white font-bold mb-1">Email Us</p>
                  <p className="text-white/50 text-sm">hello@greenleaf.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Creative Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:grid md:grid-cols-3 items-center gap-8 text-white/40 font-bold uppercase tracking-widest text-[10px] md:text-xs">
          <div className="text-center md:text-left">
            <p>© {currentYear} GreenLeaf Landscaping & Design.</p>
          </div>
          
          <div className="flex justify-center gap-8">
            <Link to="/privacy" className="hover:text-brand-accent transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-brand-accent transition-colors">Terms</Link>
            <Link to="/sitemap" className="hover:text-brand-accent transition-colors">Sitemap</Link>
          </div>

          <div className="flex md:justify-end items-center gap-2">
            <span>Designed with passion by</span>
            <a 
              href="https://iyonicorp.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-brand-accent hover:text-white transition-colors"
            >
              iyonicorp
            </a>
          </div>
        </div>
      </div>

      <motion.button
        onClick={scrollToTop}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-12 right-12 w-16 h-16 bg-brand-accent text-[#0a0f0d] rounded-2xl shadow-2xl flex items-center justify-center z-50 group border border-white/10"
      >
        <ArrowUp className="h-8 w-8 font-black group-hover:scale-110 transition-transform" />
      </motion.button>
    </footer>
  );
};

export default Footer;
