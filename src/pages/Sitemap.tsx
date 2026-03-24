import PageLayout from '../components/PageLayout';
import { Link } from 'react-router-dom';

const Sitemap = () => {
  const links = [
    { title: 'Main', items: [{ name: 'Home', path: '/' }, { name: 'Contact', path: '/#contact' }] },
    { title: 'Company', items: [
      { name: 'About Us', path: '/about' },
      { name: 'Our Team', path: '/team' },
      { name: 'Sustainability', path: '/sustainability' },
      { name: 'Testimonials', path: '/testimonials' },
      { name: 'Careers', path: '/careers' }
    ]},
    { title: 'Services', items: [
      { name: 'Landscape Design', path: '/services/design' },
      { name: 'Garden Installation', path: '/services/garden' },
      { name: 'Hardscaping', path: '/services/hardscaping' },
      { name: 'Lawn Maintenance', path: '/services/lawn' },
      { name: 'Irrigation Systems', path: '/services/irrigation' }
    ]},
    { title: 'Legal', items: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' }
    ]}
  ];

  return (
    <PageLayout title="Sitemap">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        {links.map((section) => (
          <div key={section.title}>
            <h3 className="text-3xl font-black text-gray-900 mb-8 border-l-4 border-brand-accent pl-4">{section.title}</h3>
            <ul className="space-y-4">
              {section.items.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-lg text-gray-500 font-bold hover:text-brand-primary transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-3 h-[2px] bg-brand-accent mr-0 group-hover:mr-2 transition-all"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PageLayout>
  );
};

export default Sitemap;
