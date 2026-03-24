import { ArrowRight, Leaf, MousePointer2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-105"
          poster="https://www.hok.com/wp-content/uploads/2023/04/1-CorporativoNeuchatel-1900x1270-1.jpg"
        >
          {/* Using a high-quality placeholder image since I don't have a video URL, but the structure is there */}
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow flex items-center pt-32 pb-12">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center space-x-3 bg-brand-accent/20 backdrop-blur-xl px-5 py-2.5 rounded-full mb-8 border border-brand-accent/40 group cursor-default">
              <Leaf className="h-5 w-5 text-brand-accent animate-pulse" />
              <span className="text-white text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                Premier Landscape Architecture
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] mb-8 tracking-tighter">
              Bespoke <br />
              <span className="text-brand-accent italic font-serif lowercase">outdoors.</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl leading-relaxed font-light">
              Crafting timeless sanctuaries that blend architectural precision with the raw beauty of nature. Your property, reinvented.
            </p>

            <div className="flex flex-col sm:flex-row items-center space-y-5 sm:space-y-0 sm:space-x-8">
              <motion.a
                whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(212, 175, 55, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="w-full sm:w-auto px-12 py-6 bg-brand-accent text-brand-primary rounded-full font-black text-lg flex items-center justify-center space-x-3 transition-all"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-6 w-6" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
                whileTap={{ scale: 0.95 }}
                href="#portfolio"
                className="w-full sm:w-auto px-12 py-6 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-bold text-lg flex items-center justify-center transition-all"
              >
                Explore Gallery
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats or badges - No longer absolute bottom, but at the end of flex column */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="relative z-20 w-full px-4 sm:px-6 lg:px-8 pb-16 hidden md:block"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-end border-t border-white/10 pt-8">
          <div className="flex space-x-12">
            <div>
              <p className="text-4xl font-black text-white mb-1">15+</p>
              <p className="text-white/50 uppercase tracking-widest text-xs font-bold">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-black text-white mb-1">500+</p>
              <p className="text-white/50 uppercase tracking-widest text-xs font-bold">Gardens Created</p>
            </div>
            <div>
              <p className="text-4xl font-black text-white mb-1">24</p>
              <p className="text-white/50 uppercase tracking-widest text-xs font-bold">Design Awards</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 animate-bounce">
            <span className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold">Scroll to discover</span>
            <MousePointer2 className="h-4 w-4 text-white/40 rotate-180" />
          </div>
        </div>
      </motion.div>

      {/* Elegant overlay gradient for the next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
    </section>
  );
};

export default Hero;
