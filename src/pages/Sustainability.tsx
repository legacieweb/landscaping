import PageLayout from '../components/PageLayout';
import SharedContact from '../components/SharedContact';
import { Leaf, Recycle, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';

const Sustainability = () => {
  const initiatives = [
    { title: 'Zero Waste', icon: <Recycle className="h-12 w-12" />, description: 'We ensure all garden waste is composted and reused on our project sites.' },
    { title: 'Native Species', icon: <Leaf className="h-12 w-12" />, description: '90% of our planting choices focus on indigenous species to support local ecosystems.' },
    { title: 'Water Management', icon: <Droplets className="h-12 w-12" />, description: 'Smart irrigation systems that reduce water consumption by up to 60%.' },
  ];

  return (
    <PageLayout 
      title="Earth First" 
      subtitle="Designing with a deep commitment to planetary health and ecological balance."
      image="https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&q=80&w=2000"
    >
      <div className="py-24">
        <div className="max-w-4xl prose prose-2xl text-gray-600 font-medium leading-relaxed mb-32">
          <p className="text-3xl font-black text-gray-900 leading-tight tracking-tight mb-12">
            A beautiful garden is an <span className="text-brand-primary italic">active ecosystem</span>. Our goal is to enhance local biodiversity through intelligent, native-first design principles.
          </p>
          <p>
            At GreenLeaf, sustainability isn't an afterthought—it's the core of our multi-disciplinary approach. We utilize smart technology, ethical sourcing, and natural materials to build landscapes that give back to the planet.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {initiatives.map((item, i) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-12 bg-brand-secondary rounded-[4rem] border border-gray-100 shadow-xl shadow-gray-100/50 hover:shadow-2xl transition-all group"
            >
              <div className="w-24 h-24 bg-white text-brand-primary rounded-[2rem] flex items-center justify-center mb-10 shadow-lg group-hover:bg-brand-primary group-hover:text-white transition-colors duration-500">
                {item.icon}
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-6 tracking-tight">{item.title}</h3>
              <p className="text-gray-500 font-bold leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      
      <SharedContact />
    </PageLayout>
  );
};

export default Sustainability;
