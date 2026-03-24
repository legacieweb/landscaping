import { TreeDeciduous, Shovel, Ruler, Hammer } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: 'Landscape Design',
      description: 'Custom 3D designs tailored to your property, lifestyle, and aesthetic preferences.',
      icon: <Ruler className="h-10 w-10" />,
      image: 'https://res.cloudinary.com/vectorworks/image/upload/f_auto,q_auto/v1727985157/article/what-is-landscape-architecture/23_Surface_678_ackSmithPark_2.jpg',
    },
    {
      title: 'Garden Installation',
      description: 'Expert planting, soil enrichment, and seasonal flower beds for a vibrant garden.',
      icon: <TreeDeciduous className="h-10 w-10" />,
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Hardscaping',
      description: 'Professional installation of patios, walkways, retaining walls, and outdoor kitchens.',
      icon: <Hammer className="h-10 w-10" />,
      image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Lawn Maintenance',
      description: 'Precision mowing, fertilization, and weed control for a lush, green lawn year-round.',
      icon: <Shovel className="h-10 w-10" />,
      image: 'https://images.unsplash.com/photo-1584479898061-15742e14f50d?auto=format&fit=crop&q=80&w=800',
    },
  ];

  return (
    <section id="services" className="py-32 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 space-y-6 md:space-y-0">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-primary font-black uppercase tracking-[0.3em] text-sm mb-4 block"
            >
              Excellence in Craft
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-black text-gray-900 leading-tight"
            >
              Solutions for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-green-800 italic font-serif lowercase">extraordinary</span> living.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-gray-500 max-w-sm text-lg font-medium italic"
          >
            "A garden should be a world unto itself, a place where time slows down."
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[500px] rounded-[3rem] overflow-hidden shadow-2xl shadow-gray-200"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/20 to-transparent"></div>
              
              <div className="absolute inset-0 p-12 flex flex-col justify-end">
                <div className="mb-6 w-20 h-20 bg-brand-accent rounded-3xl flex items-center justify-center text-brand-primary shadow-xl group-hover:-translate-y-2 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-4xl font-black text-white mb-4 group-hover:text-brand-accent transition-colors">{service.title}</h3>
                <p className="text-white/80 text-lg max-w-md leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
