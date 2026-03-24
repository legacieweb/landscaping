import PageLayout from '../components/PageLayout';
import SharedContact from '../components/SharedContact';
import { ArrowRight, Star, Heart, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const Careers = () => {
  const positions = [
    { title: 'Project Manager', type: 'Full-time', location: 'Austin, TX' },
    { title: 'Landscape Architect', type: 'Full-time', location: 'Remote / Austin' },
    { title: 'Master Mason', type: 'Full-time', location: 'Austin, TX' },
  ];

  return (
    <PageLayout 
      title="Join the Craft" 
      subtitle="Seeking the most talented architects, horticulturists, and craftsmen."
      image="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000"
    >
      <div className="py-24">
        <div className="grid lg:grid-cols-2 gap-24 mb-32 items-center">
          <div className="prose prose-2xl text-gray-600 font-medium leading-relaxed">
            <h2 className="text-4xl font-black text-gray-900 mb-10 tracking-tight leading-tight">Elevate your <span className="text-brand-primary italic">career</span> standards.</h2>
            <p>At GreenLeaf, we don't just offer jobs—we offer a lifetime of craft. Our team is a multi-disciplinary collective where every voice contributes to the masterpiece.</p>
            <div className="grid sm:grid-cols-3 gap-8 not-prose mt-12">
              <div className="text-center">
                <Heart className="h-8 w-8 text-brand-primary mx-auto mb-4" />
                <p className="font-black text-gray-900 uppercase tracking-widest text-[10px]">Passion</p>
              </div>
              <div className="text-center">
                <Star className="h-8 w-8 text-brand-primary mx-auto mb-4" />
                <p className="font-black text-gray-900 uppercase tracking-widest text-[10px]">Precision</p>
              </div>
              <div className="text-center">
                <Target className="h-8 w-8 text-brand-primary mx-auto mb-4" />
                <p className="font-black text-gray-900 uppercase tracking-widest text-[10px]">Purpose</p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[4rem] shadow-2xl h-[500px]">
             <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" />
          </div>
        </div>

        <h3 className="text-4xl font-black text-gray-900 mb-12 tracking-tight">Open Opportunities</h3>
        <div className="space-y-8 max-w-5xl">
          {positions.map((job, i) => (
            <motion.div 
              key={job.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-12 bg-brand-secondary rounded-[3rem] border border-gray-100 flex flex-col md:flex-row justify-between items-center group hover:bg-white hover:shadow-2xl transition-all duration-500"
            >
              <div>
                <h3 className="text-4xl font-black text-gray-900 mb-3 tracking-tight">{job.title}</h3>
                <p className="text-gray-500 font-black uppercase tracking-[0.3em] text-xs">{job.type} | {job.location}</p>
              </div>
              <button className="mt-8 md:mt-0 px-12 py-5 bg-brand-primary text-white rounded-[2rem] font-black group-hover:scale-105 transition-transform flex items-center space-x-3 shadow-xl shadow-brand-primary/20">
                <span>Join the team</span>
                <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      
      <SharedContact />
    </PageLayout>
  );
};

export default Careers;
