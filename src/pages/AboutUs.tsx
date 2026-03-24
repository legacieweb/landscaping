import PageLayout from '../components/PageLayout';
import SharedContact from '../components/SharedContact';
import { motion } from 'framer-motion';

const AboutUs = () => {
  return (
    <PageLayout 
      title="About GreenLeaf" 
      subtitle="Crafting extraordinary outdoor living spaces with passion and precision since 2010."
      image="https://images.unsplash.com/photo-1558905619-17254261be64?auto=format&fit=crop&q=80&w=2000"
    >
      <div className="max-w-4xl mx-auto py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="prose prose-2xl max-w-none text-gray-600 font-medium leading-relaxed"
        >
          <p className="mb-12 text-3xl font-black text-gray-900 leading-tight tracking-tight">
            We don't just landscape properties. We design <span className="text-brand-primary italic">sanctuaries</span> that inspire the soul and elevate the standard of modern living.
          </p>
          
          <div className="grid md:grid-cols-2 gap-16 not-prose mb-20">
            <div>
              <h3 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-brand-accent pl-6 uppercase tracking-widest text-sm">Our Philosophy</h3>
              <p className="text-gray-500 font-bold leading-relaxed">
                We believe that the boundary between home and nature should be invisible. Every project begins with a deep respect for the existing ecosystem and a vision for its ultimate potential.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-brand-accent pl-6 uppercase tracking-widest text-sm">Our Standards</h3>
              <p className="text-gray-500 font-bold leading-relaxed">
                From the selection of rare specimen trees to the precision of our master masons, we settle for nothing less than absolute perfection. Our work is built to endure generations.
              </p>
            </div>
          </div>

          <p className="mb-12">
            Founded in 2010 by a group of passionate landscape architects and environmentalists, GreenLeaf has grown into a premier destination for luxury outdoor design. Our multi-disciplinary team brings together horticulture, engineering, and fine art to deliver results that are as sustainable as they are breathtaking.
          </p>
        </motion.div>
      </div>
      
      <SharedContact />
    </PageLayout>
  );
};

export default AboutUs;
