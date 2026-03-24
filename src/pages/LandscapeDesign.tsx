import PageLayout from '../components/PageLayout';

const LandscapeDesign = () => {
  return (
    <PageLayout title="Landscape Design">
      <div className="flex flex-col md:flex-row gap-16 mb-24">
        <div className="md:w-1/2 rounded-[3.5rem] overflow-hidden shadow-2xl h-[400px]">
          <img src="https://images.unsplash.com/photo-1590019223936-3f67a47f1b2a?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
        </div>
        <div className="md:w-1/2 prose max-w-none text-gray-600">
          <h2 className="text-4xl font-black text-gray-900 mb-8 leading-tight">Designing Outdoor <span className="text-brand-accent">Masterpieces</span></h2>
          <p className="text-xl mb-8 leading-relaxed font-medium">Our design process is built on understanding your lifestyle. We create detailed 3D renderings to help you visualize your new sanctuary before the first stone is laid.</p>
          <ul className="space-y-4 list-none p-0">
            {['Comprehensive Property Analysis', '3D Photorealistic Renderings', 'Material Selection Advice', 'Lighting & Drainage Plans'].map((item) => (
              <li key={item} className="flex items-center space-x-4">
                <span className="w-4 h-4 bg-brand-accent rounded-full"></span>
                <span className="text-lg font-bold text-gray-900 tracking-tight">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageLayout>
  );
};

export default LandscapeDesign;
