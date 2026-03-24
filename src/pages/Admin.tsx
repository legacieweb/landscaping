import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Settings, 
  Search, 
  Bell, 
  TrendingUp, 
  ArrowUpRight, 
  MessageSquare,
  BarChart3,
  LogOut,
  Leaf,
  CheckCircle2,
  XCircle,
  Eye,
  Plus,
  Target,
  Shield,
  Palette,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Menu,
  X
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || 'null');
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
      return;
    }
    
    // Mock data for Inquiries if empty
    let allInquiries = JSON.parse(localStorage.getItem('greenleaf_inquiries') || '[]');
    if (allInquiries.length === 0) {
      allInquiries = [
        { id: '1', name: 'Sarah Johnson', email: 'sarah.j@example.com', service: 'Landscape Design', date: new Date().toISOString(), status: 'New' },
        { id: '2', name: 'Michael Chen', email: 'm.chen@techcorp.com', service: 'Irrigation System', date: new Date(Date.now() - 86400000).toISOString(), status: 'In Progress' },
        { id: '3', name: 'Emma Wilson', email: 'emma.w@lifestyle.me', service: 'Hardscaping', date: new Date(Date.now() - 172800000).toISOString(), status: 'Completed' },
        { id: '4', name: 'James Miller', email: 'james@miller.com', service: 'Garden Installation', date: new Date(Date.now() - 259200000).toISOString(), status: 'New' }
      ];
      localStorage.setItem('greenleaf_inquiries', JSON.stringify(allInquiries));
    }
    setInquiries(allInquiries);

    // Mock data for Leads
    const mockLeads = [
      { id: '1', name: 'Grand Hotel Oasis', budget: '$50,000+', source: 'Referral', probability: '85%' },
      { id: '2', name: 'Silicon Valley Campus', budget: '$200,000+', source: 'Website', probability: '60%' },
      { id: '3', name: 'Riverside Park Reno', budget: '$120,000+', source: 'Government Bid', probability: '45%' },
      { id: '4', name: 'Tech Hub Rooftop', budget: '$35,000+', source: 'Instagram', probability: '95%' }
    ];
    setLeads(mockLeads);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('current_user');
    navigate('/login');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Inquiries':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-black text-gray-900">Client Inquiries</h2>
                <p className="text-gray-500 font-medium">Manage and respond to new project requests</p>
              </div>
              <div className="flex space-x-4">
                <button className="px-6 py-3 bg-white border border-gray-100 rounded-xl font-bold text-sm shadow-sm hover:shadow-md transition-all">Filter</button>
                <button className="px-6 py-3 bg-brand-primary text-white rounded-xl font-bold text-sm shadow-xl shadow-brand-primary/20 hover:scale-105 transition-all">Export CSV</button>
              </div>
            </div>
            <div className="bg-white rounded-[3rem] border border-gray-100 overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Client</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Service</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Date</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {inquiries.length > 0 ? inquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-10 py-8">
                        <p className="font-black text-gray-900">{inq.name}</p>
                        <p className="text-gray-400 text-xs font-medium">{inq.email}</p>
                      </td>
                      <td className="px-10 py-8 font-bold text-gray-700">{inq.service}</td>
                      <td className="px-10 py-8 text-gray-500 font-medium">{new Date(inq.date).toLocaleDateString()}</td>
                      <td className="px-10 py-8">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          inq.status === 'New' ? 'bg-blue-50 text-blue-600' : 
                          inq.status === 'In Progress' ? 'bg-yellow-50 text-yellow-600' : 
                          'bg-green-50 text-green-600'
                        }`}>
                          {inq.status || 'New'}
                        </span>
                      </td>
                      <td className="px-10 py-8">
                        <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-brand-primary transition-all shadow-sm">
                          <Eye className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={5} className="px-10 py-20 text-center text-gray-400 font-bold">No inquiries found in database.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        );
      case 'Leads':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-black text-gray-900">Sales Leads</h2>
                <p className="text-gray-500 font-medium">Track potential high-value commercial projects</p>
              </div>
              <button className="px-8 py-4 bg-brand-primary text-white rounded-2xl font-black text-sm shadow-xl shadow-brand-primary/20 hover:scale-105 transition-all flex items-center space-x-2">
                <Plus className="h-5 w-5" />
                <span>Add Lead</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {leads.map((lead) => (
                <div key={lead.id} className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-16 h-16 bg-brand-primary/5 rounded-2xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all">
                      <Target className="h-8 w-8" />
                    </div>
                    <span className="px-4 py-2 bg-green-50 text-green-600 rounded-xl text-xs font-black">{lead.probability} Match</span>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2">{lead.name}</h3>
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="p-4 bg-gray-50 rounded-2xl">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Budget</p>
                      <p className="font-black text-gray-900">{lead.budget}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-2xl">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Source</p>
                      <p className="font-black text-gray-900">{lead.source}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'Projects':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {['Azure Estate', 'Zen Retreat', 'Modern Patio', 'Corporate Plaza', 'Eco Garden'].map((p, i) => (
              <div key={i} className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm group hover:shadow-2xl transition-all">
                <div className="h-48 bg-gray-100 rounded-[2rem] mb-8 overflow-hidden relative">
                  <div className="w-full h-full bg-brand-primary/10 flex items-center justify-center">
                    <Briefcase className="h-12 w-12 text-brand-primary/20" />
                  </div>
                  <div className="absolute top-4 right-4 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-xl text-[10px] font-black text-brand-primary uppercase tracking-widest">
                    Active
                  </div>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">{p}</h3>
                <p className="text-brand-primary font-black uppercase tracking-widest text-[10px] mb-6">Phase: Construction</p>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-gray-400">Progress</span>
                    <span className="text-gray-900 font-black">{65 + i * 5}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-primary rounded-full transition-all duration-1000" style={{ width: `${65 + i * 5}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
            <button className="border-4 border-dashed border-gray-100 rounded-[3rem] flex flex-col items-center justify-center p-10 text-gray-300 hover:text-brand-primary hover:border-brand-primary transition-all group min-h-[400px]">
              <div className="w-20 h-20 rounded-full border-4 border-dashed border-current flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Plus className="h-10 w-10" />
              </div>
              <span className="font-black uppercase tracking-widest text-sm">Create New Project</span>
            </button>
          </motion.div>
        );
      case 'Designers':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-black text-gray-900">Elite Designers</h2>
                <p className="text-gray-500 font-medium">Our world-class landscape architecture team</p>
              </div>
              <button className="px-8 py-4 bg-brand-primary text-white rounded-2xl font-black text-sm shadow-xl shadow-brand-primary/20 hover:scale-105 transition-all">Recruit Talent</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: 'Alex Rivera', role: 'Senior Architect', projects: 24, rating: 4.9 },
                { name: 'Elena Kostic', role: 'Garden Designer', projects: 18, rating: 5.0 },
                { name: 'Marcus Thorne', role: 'Hardscape Specialist', projects: 31, rating: 4.8 },
                { name: 'Sarah Vance', role: 'Sustainability Expert', projects: 12, rating: 4.7 }
              ].map((designer, i) => (
                <div key={i} className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all text-center">
                  <div className="w-24 h-24 bg-gray-100 rounded-[2rem] mx-auto mb-6 flex items-center justify-center text-3xl font-black text-brand-primary">
                    {designer.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-1">{designer.name}</h3>
                  <p className="text-brand-primary text-[10px] font-black uppercase tracking-widest mb-6">{designer.role}</p>
                  <div className="flex justify-around py-6 border-t border-gray-50">
                    <div>
                      <p className="text-lg font-black text-gray-900">{designer.projects}</p>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Projects</p>
                    </div>
                    <div>
                      <p className="text-lg font-black text-gray-900">{designer.rating}</p>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Rating</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'Settings':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-12 border-b border-gray-100">
                <h2 className="text-3xl font-black text-gray-900 mb-2">System Settings</h2>
                <p className="text-gray-500 font-medium">Configure your administrative workspace</p>
              </div>
              <div className="p-12 space-y-12">
                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs mb-4">Account Profile</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">Update your personal information and administrative role.</p>
                  </div>
                  <div className="md:col-span-2 space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Full Name</label>
                        <input type="text" defaultValue="Admin User" className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-primary outline-none transition-all font-bold" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Email Address</label>
                        <input type="email" defaultValue="admin@greenleaf.com" className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-primary outline-none transition-all font-bold" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-12 border-t border-gray-50 grid md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs mb-4">Security</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">Manage your password and two-factor authentication.</p>
                  </div>
                  <div className="md:col-span-2">
                    <button className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm hover:bg-black transition-all shadow-xl shadow-black/10 flex items-center space-x-2">
                      <Shield className="h-5 w-5" />
                      <span>Update Password</span>
                    </button>
                  </div>
                </div>
                <div className="pt-12 border-t border-gray-50 flex justify-end">
                  <button className="px-10 py-5 bg-brand-primary text-white rounded-[2rem] font-black shadow-2xl shadow-brand-primary/30 hover:scale-105 transition-all">Save All Changes</button>
                </div>
              </div>
            </div>
          </motion.div>
        );
      default:
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {[
                { label: 'Total Inquiries', value: inquiries.length, change: '+12%', icon: <MessageSquare className="h-6 w-6" /> },
                { label: 'Sales Leads', value: leads.length, change: '+5', icon: <Target className="h-6 w-6" /> },
                { label: 'Active Projects', value: '18', change: '+2', icon: <Briefcase className="h-6 w-6" /> },
                { label: 'Revenue', value: '$240k', change: '+18%', icon: <DollarSign className="h-6 w-6" /> },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
                  <div className="w-14 h-14 bg-gray-50 text-brand-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    {stat.icon}
                  </div>
                  <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">{stat.label}</p>
                  <div className="flex items-baseline space-x-3">
                    <span className="text-3xl font-black text-gray-900">{stat.value}</span>
                    <span className="text-green-500 text-[10px] font-black">{stat.change}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight">Recent Inquiries</h3>
                  <button onClick={() => setActiveTab('Inquiries')} className="text-brand-primary font-black text-sm hover:underline">View All</button>
                </div>
                <div className="space-y-6">
                  {inquiries.slice(0, 4).map((inq, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-gray-50 rounded-[2rem] hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-black text-brand-primary shadow-sm">
                          {inq.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-black text-gray-900">{inq.name}</p>
                          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{inq.service}</p>
                        </div>
                      </div>
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        inq.status === 'New' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                      }`}>
                        {inq.status || 'New'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-brand-primary rounded-[3rem] p-10 text-white relative overflow-hidden flex flex-col justify-between">
                <div className="relative z-10">
                  <h3 className="text-2xl font-black mb-4">Elite Growth</h3>
                  <p className="text-white/60 font-medium leading-relaxed mb-8">Performance metrics are exceeding targets by 24% this quarter.</p>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-2">
                        <span>Project Completion</span>
                        <span>92%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-accent w-[92%] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="mt-12 py-5 bg-white text-brand-primary rounded-2xl font-black shadow-xl hover:scale-105 transition-all">Download Report</button>
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -mr-24 -mt-24"></div>
              </div>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Mobile Hamburger Button */}
      <div className="lg:hidden fixed top-6 left-6 z-50">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-4 bg-brand-primary text-white rounded-2xl shadow-xl shadow-brand-primary/20"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[60] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-[70] w-72 bg-brand-primary text-white p-8 flex flex-col 
        transition-transform duration-300 lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        shadow-2xl
      `}>
        <div className="flex items-center justify-between mb-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="p-2 bg-brand-accent rounded-lg">
              <Leaf className="h-6 w-6 text-brand-primary" />
            </div>
            <span className="text-2xl font-black tracking-tighter">GreenAdmin</span>
          </Link>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 hover:bg-white/10 rounded-xl transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex-grow space-y-4">
          {['Overview', 'Inquiries', 'Leads', 'Projects', 'Designers', 'Settings'].map((item) => (
            <button
              key={item}
              onClick={() => {
                setActiveTab(item);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center space-x-4 px-6 py-4 rounded-2xl font-bold transition-all ${
                activeTab === item ? 'bg-white/10 text-brand-accent' : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {item === 'Overview' && <BarChart3 className="h-5 w-5" />}
              {item === 'Inquiries' && <MessageSquare className="h-5 w-5" />}
              {item === 'Leads' && <Target className="h-5 w-5" />}
              {item === 'Projects' && <Briefcase className="h-5 w-5" />}
              {item === 'Designers' && <Palette className="h-5 w-5" />}
              {item === 'Settings' && <Settings className="h-5 w-5" />}
              <span>{item}</span>
            </button>
          ))}
        </nav>

        <button onClick={handleLogout} className="flex items-center space-x-4 px-6 py-4 text-white/40 hover:text-white font-bold transition-all mt-auto">
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 lg:p-12 overflow-y-auto w-full">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 mt-16 lg:mt-0">
          <div>
            <h1 className="text-3xl lg:text-4xl font-black text-gray-900 tracking-tight">{activeTab}</h1>
            <p className="text-gray-500 font-medium italic">Command Center Excellence</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-3 bg-white rounded-2xl border border-gray-100 text-gray-400 hover:text-brand-primary transition-all shadow-sm">
              <Bell className="h-6 w-6" />
            </button>
            <div className="flex items-center space-x-3 bg-white p-2 pr-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-10 h-10 bg-brand-primary text-white rounded-xl flex items-center justify-center font-black">A</div>
              <span className="font-bold text-gray-700 text-sm">Administrator</span>
            </div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default Admin;
