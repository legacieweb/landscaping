import PageLayout from '../components/PageLayout';

const Hardscaping = () => {
  return (
    <PageLayout title="Hardscaping">
      <div className="flex flex-col md:flex-row gap-16 mb-24">
        <div className="md:w-1/2 rounded-[3.5rem] overflow-hidden shadow-2xl h-[400px]">
          <img src="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
        </div>
        <div className="md:w-1/2 prose max-w-none text-gray-600">
          <h2 className="text-4xl font-black text-gray-900 mb-8 leading-tight">Precision Stone & <span className="text-brand-accent">Masonry</span></h2>
          <p className="text-xl mb-8 leading-relaxed font-medium">Elevate your property with masterfully crafted stone walls, patios, and walkways. Our masonry is designed to last a lifetime.</p>
          <ul className="space-y-4 list-none p-0">
            {['Natural Stone Patios', 'Dry Stack Retaining Walls', 'Outdoor Kitchen Builds', 'Custom Fire Features'].map((item) => (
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

export default Hardscaping;
