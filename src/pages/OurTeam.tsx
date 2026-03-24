import PageLayout from '../components/PageLayout';
import SharedContact from '../components/SharedContact';
import { motion } from 'framer-motion';

const OurTeam = () => {
  const team = [
    { name: 'John Davis', role: 'Principal Architect', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400', bio: 'With over 20 years of experience, John brings an architectural precision to every landscape.' },
    { name: 'Sarah Miller', role: 'Horticulture Specialist', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400', bio: 'Sarah specializes in native species and sustainable ecosystem design.' },
    { name: 'Robert Chen', role: 'Master Mason', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400', bio: 'Robert is a world-class mason known for his intricate natural stone patterns.' },
  ];

  return (
    <PageLayout 
      title="Meet the Masters" 
      subtitle="A multi-disciplinary collective of artists, architects, and environmentalists."
      image="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000"
    >
      <div className="py-24">
        <div className="grid md:grid-cols-3 gap-16">
          {team.map((member, i) => (
            <motion.div 
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="relative overflow-hidden rounded-[3rem] aspect-[3/4] mb-10 shadow-2xl border border-gray-100">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h3 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">{member.name}</h3>
              <p className="text-brand-primary font-black uppercase tracking-[0.2em] text-sm mb-6">{member.role}</p>
              <p className="text-gray-500 font-medium leading-relaxed max-w-sm mx-auto">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
      
      <SharedContact />
    </PageLayout>
  );
};

export default OurTeam;
