import PageLayout from '../components/PageLayout';
import SharedContact from '../components/SharedContact';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const reviews = [
    { author: 'Emily Watson', project: 'Modern Patio Garden', comment: 'GreenLeaf transformed our backyard into a masterpiece. Their attention to detail is second to none. Truly architectural perfection.' },
    { author: 'Thomas Blake', project: 'Lush Backyard Oasis', comment: 'The team was professional, clean, and delivered beyond our expectations. Our garden has become our favorite room in the house.' },
    { author: 'James Sterling', project: 'Custom Stone Pathway', comment: 'Excellent communication and craftsmanship. The masonry work is world-class. We could not be happier with the results.' },
  ];

  return (
    <PageLayout 
      title="Client Stories" 
      subtitle="The experiences and transformations of our most discerning clients."
      image="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&q=80&w=2000"
    >
      <div className="py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {reviews.map((item, i) => (
            <motion.div 
              key={item.author}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="p-16 bg-white rounded-[4rem] border border-gray-100 shadow-2xl relative group hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="flex space-x-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-accent text-brand-accent" />
                ))}
              </div>
              <Quote className="h-16 w-16 text-brand-primary/5 absolute top-12 right-12 group-hover:text-brand-accent/10 transition-colors" />
              <p className="text-2xl text-gray-700 italic font-medium leading-relaxed mb-12 relative z-10">"{item.comment}"</p>
              <div>
                <h4 className="text-3xl font-black text-gray-900 tracking-tight">{item.author}</h4>
                <p className="text-brand-primary font-black uppercase tracking-[0.2em] text-xs mt-2">{item.project}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <SharedContact />
    </PageLayout>
  );
};

export default Testimonials;
