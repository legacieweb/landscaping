import { motion } from 'framer-motion';

const Portfolio = () => {
  const projects = [
    {
      title: 'The Stone Oasis',
      category: 'Hardscaping',
      image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Zen Garden Retreat',
      category: 'Gardening',
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'The Modern Pathway',
      category: 'Design',
      image: 'https://i0.wp.com/dennis7dees.com/wp-content/uploads/2021/08/modern-woodland-9.jpg?resize=1080%2C675&ssl=1',
    },
    {
      title: 'Azure Waterside',
      category: 'Water Features',
      image: 'https://images.unsplash.com/photo-1557429287-b2e26467fc2b?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Verdant Estate',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1584479898061-15742e14f50d?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Botanical Heaven',
      category: 'Eco-Friendly',
      image: 'https://images.unsplash.com/photo-1584479712711-20d235850901?auto=format&fit=crop&q=80&w=800',
    },
  ];

  return (
    <section id="portfolio" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 space-y-8 md:space-y-0">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-primary font-black uppercase tracking-[0.3em] text-sm mb-4 block"
            >
              Our Gallery
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black text-gray-900 leading-[0.9] tracking-tighter"
            >
              Curated <br />
              <span className="text-brand-accent italic font-serif lowercase">transformations.</span>
            </motion.h2>
          </div>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-12 py-5 bg-brand-primary text-white rounded-full font-black shadow-2xl shadow-brand-primary/20 hover:bg-brand-primary/90 transition-all text-lg"
          >
            Request Case Studies
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto lg:h-[1200px]">
          {/* Bento Grid Layout */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="md:col-span-8 relative overflow-hidden rounded-[3rem] shadow-2xl group min-h-[400px]"
          >
            <img src={projects[0].image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent"></div>
            <div className="absolute bottom-12 left-12">
              <span className="px-4 py-1 bg-brand-accent text-brand-primary text-xs font-black uppercase rounded-full mb-4 inline-block">{projects[0].category}</span>
              <h3 className="text-4xl font-black text-white">{projects[0].title}</h3>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="md:col-span-4 relative overflow-hidden rounded-[3rem] shadow-2xl group min-h-[400px]"
          >
            <img src={projects[1].image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent"></div>
            <div className="absolute bottom-12 left-12">
              <span className="px-4 py-1 bg-brand-accent text-brand-primary text-xs font-black uppercase rounded-full mb-4 inline-block">{projects[1].category}</span>
              <h3 className="text-3xl font-black text-white">{projects[1].title}</h3>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="md:col-span-4 relative overflow-hidden rounded-[3rem] shadow-2xl group min-h-[400px]"
          >
            <img src={projects[2].image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent"></div>
            <div className="absolute bottom-12 left-12">
              <span className="px-4 py-1 bg-brand-accent text-brand-primary text-xs font-black uppercase rounded-full mb-4 inline-block">{projects[2].category}</span>
              <h3 className="text-3xl font-black text-white">{projects[2].title}</h3>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="md:col-span-8 relative overflow-hidden rounded-[3rem] shadow-2xl group min-h-[400px]"
          >
            <img src={projects[3].image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent"></div>
            <div className="absolute bottom-12 left-12">
              <span className="px-4 py-1 bg-brand-accent text-brand-primary text-xs font-black uppercase rounded-full mb-4 inline-block">{projects[3].category}</span>
              <h3 className="text-4xl font-black text-white">{projects[3].title}</h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
