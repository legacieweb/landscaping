import { motion } from 'framer-motion';
import { Coffee, ClipboardCheck, Ruler, TreeDeciduous } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      title: 'Initial Consultation',
      description: 'We meet on-site to understand your vision, lifestyle, and property potential.',
      icon: <Coffee className="h-8 w-8" />,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'Design & Planning',
      description: 'Our architects create detailed 3D renderings and material specifications.',
      icon: <Ruler className="h-8 w-8" />,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Expert Construction',
      description: 'Our master craftsmen bring the design to life with surgical precision.',
      icon: <ClipboardCheck className="h-8 w-8" />,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Final Reveal',
      description: 'A walk-through of your new sanctuary, ensuring every detail is perfect.',
      icon: <TreeDeciduous className="h-8 w-8" />,
      color: 'bg-emerald-100 text-emerald-600',
    },
  ];

  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-primary font-black uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            The Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-gray-900 mb-6"
          >
            How We Create <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-green-600">
              Masterpieces.
            </span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-100/50 group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500">
                  <div className={`w-20 h-20 ${step.color} rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-current/10`}>
                    {step.icon}
                  </div>
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-5xl font-black text-gray-100 group-hover:text-brand-primary/10 transition-colors">0{index + 1}</span>
                    <h3 className="text-2xl font-bold text-gray-900 leading-tight">{step.title}</h3>
                  </div>
                  <p className="text-gray-500 leading-relaxed font-medium">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
