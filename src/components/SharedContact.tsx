import { motion } from 'framer-motion';
import { Phone, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SharedContact = () => {
  return (
    <section className="py-24 mt-24">
      <div className="bg-[#0a0f0d] rounded-[4rem] overflow-hidden relative shadow-2xl">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/20 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-accent/10 rounded-full blur-[100px] -ml-32 -mb-32 pointer-events-none"></div>
        
        <div className="relative z-10 px-8 py-20 lg:p-24 flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="max-w-2xl text-center lg:text-left">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-accent font-black uppercase tracking-[0.3em] text-sm mb-6 block"
            >
              Start Your Transformation
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] mb-10">
              Ready to create <br />
              <span className="text-brand-accent italic font-serif lowercase">extraordinary?</span>
            </h2>
            <p className="text-xl text-white/60 font-medium mb-12 max-w-xl">
              Whether you have a clear vision or need design inspiration, our team is here to bring your property to life.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand-accent border border-white/10">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-white font-black">(555) 123-4567</p>
                  <p className="text-white/40 text-xs uppercase font-bold tracking-widest">Call our studio</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand-accent border border-white/10">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-white font-black">Mon - Sat</p>
                  <p className="text-white/40 text-xs uppercase font-bold tracking-widest">Available 8am - 6pm</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-auto">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <Link 
                to="/#contact"
                className="px-12 py-8 bg-brand-accent text-brand-primary rounded-full font-black text-xl shadow-2xl shadow-brand-accent/20 hover:bg-white transition-all inline-flex items-center group w-full lg:w-auto justify-center"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="ml-4 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SharedContact;
