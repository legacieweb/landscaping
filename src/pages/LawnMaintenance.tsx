import PageLayout from '../components/PageLayout';

const LawnMaintenance = () => {
  return (
    <PageLayout title="Lawn Maintenance">
      <div className="flex flex-col md:flex-row-reverse gap-16 mb-24">
        <div className="md:w-1/2 rounded-[3.5rem] overflow-hidden shadow-2xl h-[400px]">
          <img src="https://images.unsplash.com/photo-1584479898061-15742e14f50d?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
        </div>
        <div className="md:w-1/2 prose max-w-none text-gray-600">
          <h2 className="text-4xl font-black text-gray-900 mb-8 leading-tight">Elite Care for <span className="text-brand-accent">Perfect Lawns</span></h2>
          <p className="text-xl mb-8 leading-relaxed font-medium">A pristine lawn is the foundation of any great landscape. Our maintenance packages provide year-round care for a lush, green carpet.</p>
          <ul className="space-y-4 list-none p-0">
            {['Precision Mowing & Edging', 'Seasonal Aeration & Seeding', 'Advanced Fertilization Plans', 'Eco-Friendly Weed Control'].map((item) => (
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

export default LawnMaintenance;
