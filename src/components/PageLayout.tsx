import type { ReactNode } from 'react';
import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion } from 'framer-motion';

interface PageLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  image?: string;
}

const PageLayout = ({ children, title, subtitle, image }: PageLayoutProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const defaultImage = "https://images.unsplash.com/photo-1558905619-17254261be64?auto=format&fit=crop&q=80&w=2000";

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Immersive Hero for sub-pages */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={image || defaultImage} 
            alt={title}
            className="w-full h-full object-cover scale-105 transition-transform duration-10000 hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-white"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-xs sm:text-sm mb-4 block">
              Explore GreenLeaf
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none mb-6">
              {title.split(' ').map((word, i) => (
                <span key={i} className={i === title.split(' ').length - 1 ? "text-brand-accent italic font-serif lowercase" : ""}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            {subtitle && (
              <p className="text-xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
                {subtitle}
              </p>
            )}
          </motion.div>
        </div>
        
        {/* Elegant curve at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-white z-10 rounded-t-[4rem]"></div>
      </section>

      <main className="relative z-20 -mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PageLayout;
