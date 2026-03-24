import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Briefcase, 
  MessageSquare, 
  Clock, 
  Settings, 
  LogOut, 
  Leaf,
  ChevronRight,
  Bell,
  Calendar,
  CheckCircle2,
  X,
  Plus,
  FileText,
  DollarSign,
  User,
  MapPin,
  ArrowRight,
  Shield,
  CreditCard,
  Menu
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const ClientDashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [user, setUser] = useState<any>(null);
  const [myInquiries, setMyInquiries] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || 'null');
    if (!currentUser || currentUser.role !== 'client') {
      navigate('/login');
      return;
    }
    setUser(currentUser);
    
    let allInquiries = JSON.parse(localStorage.getItem('greenleaf_inquiries') || '[]');
    let userInquiries = allInquiries.filter((inq: any) => inq.email === currentUser.email);
    
    if (userInquiries.length === 0) {
      // Add mock inquiries for the user
      const mockInquiries = [
        { id: 'mq1', name: currentUser.name, email: currentUser.email, service: 'Backyard Transformation', date: new Date(Date.now() - 604800000).toISOString(), status: 'Approved', budget: '$15,000 - $25,000', message: 'I want to transform my backyard into a zen garden with a small pond.' },
        { id: 'mq2', name: currentUser.name, email: currentUser.email, service: 'Garden Maintenance', date: new Date(Date.now() - 172800000).toISOString(), status: 'Pending', budget: '$200 - $500/mo', message: 'Looking for weekly lawn and garden care.' }
      ];
      allInquiries = [...allInquiries, ...mockInquiries];
      localStorage.setItem('greenleaf_inquiries', JSON.stringify(allInquiries));
      userInquiries = mockInquiries;
    }
    setMyInquiries(userInquiries);
  }, [navigate]);

  const projects = [
    { 
      id: 1, 
      name: 'Backyard Transformation', 
      status: 'In Design', 
      progress: 30, 
      date: 'Mar 20, 2026',
      description: 'Full redesign of the outdoor space including water features and sustainable plant selection.',
      milestones: [
        { name: 'Initial Consultation', completed: true, date: 'Feb 15' },
        { name: 'Site Measurement', completed: true, date: 'Feb 20' },
        { name: 'Draft Design', completed: true, date: 'Mar 01' },
        { name: 'Final Design Review', completed: false, date: 'Mar 25' },
        { name: 'Ground Breaking', completed: false, date: 'Apr 10' }
      ],
      documents: [
        { name: 'Landscape_Plan_V2.pdf', size: '4.2 MB' },
        { name: 'Plant_Selection_Guide.pdf', size: '1.8 MB' }
      ],
      leadDesigner: 'Alex Rivera',
      estimate: '$22,500'
    },
    { 
      id: 2, 
      name: 'Garden Maintenance', 
      status: 'Scheduled', 
      progress: 0, 
      date: 'Apr 05, 2026',
      description: 'Ongoing seasonal maintenance and irrigation system check.',
      milestones: [
        { name: 'Service Booking', completed: true, date: 'Mar 10' },
        { name: 'Team Assignment', completed: true, date: 'Mar 12' },
        { name: 'First Visit', completed: false, date: 'Apr 05' }
      ],
      documents: [
        { name: 'Maintenance_Schedule.pdf', size: '0.5 MB' }
      ],
      leadDesigner: 'Elena Kostic',
      estimate: '$450/mo'
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem('current_user');
    navigate('/login');
  };

  const ProjectDetailsModal = ({ project, onClose }: { project: any, onClose: () => void }) => (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 p-3 bg-gray-100 hover:bg-gray-200 rounded-2xl transition-all"
        >
          <X className="h-6 w-6 text-gray-900" />
        </button>

        <div className="p-12">
          <div className="mb-12">
            <span className="px-4 py-1.5 bg-brand-primary/10 text-brand-primary rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
              Project Details
            </span>
            <h2 className="text-4xl font-black text-gray-900 tracking-tight">{project.name}</h2>
            <p className="text-gray-500 mt-4 text-lg font-medium leading-relaxed max-w-2xl">{project.description}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-primary mb-4">
                <Clock className="h-5 w-5" />
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Current Progress</p>
              <p className="text-2xl font-black text-gray-900">{project.progress}%</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-primary mb-4">
                <DollarSign className="h-5 w-5" />
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Estimate</p>
              <p className="text-2xl font-black text-gray-900">{project.estimate}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-primary mb-4">
                <User className="h-5 w-5" />
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Lead Designer</p>
              <p className="text-2xl font-black text-gray-900">{project.leadDesigner}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center">
                <CheckCircle2 className="h-5 w-5 mr-2 text-brand-primary" />
                Project Timeline
              </h3>
              <div className="space-y-6 relative before:content-[''] before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-100">
                {project.milestones.map((m: any, i: number) => (
                  <div key={i} className="flex items-center space-x-6 relative">
                    <div className={`w-6 h-6 rounded-full border-4 border-white shadow-sm z-10 ${m.completed ? 'bg-brand-primary' : 'bg-gray-200'}`}></div>
                    <div className="flex-grow">
                      <p className={`font-black text-sm ${m.completed ? 'text-gray-900' : 'text-gray-400'}`}>{m.name}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{m.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-brand-primary" />
                Resources
              </h3>
              <div className="space-y-4">
                {project.documents.map((doc: any, i: number) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl hover:border-brand-primary transition-all group cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:text-brand-primary transition-colors">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-black text-xs text-gray-900">{doc.name}</p>
                        <p className="text-[10px] font-bold text-gray-400">{doc.size}</p>
                      </div>
                    </div>
                    <button className="p-2 text-brand-primary font-black text-[10px] uppercase tracking-widest">Download</button>
                  </div>
                ))}
                <div className="mt-8 p-6 bg-brand-primary/5 rounded-[2rem] border border-dashed border-brand-primary/20 flex flex-col items-center text-center">
                  <p className="text-xs font-bold text-gray-500 mb-4">Need to share a document?</p>
                  <button className="px-6 py-3 bg-white border border-gray-200 text-brand-primary rounded-xl font-black text-[10px] uppercase tracking-widest shadow-sm hover:shadow-md transition-all">
                    Upload File
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-12 border-t border-gray-100 flex flex-col md:flex-row gap-4">
            <button className="flex-grow py-5 bg-brand-primary text-white rounded-2xl font-black shadow-xl shadow-brand-primary/20 hover:scale-[1.02] transition-all">
              Message Project Team
            </button>
            <button className="flex-grow py-5 bg-gray-900 text-white rounded-2xl font-black shadow-xl shadow-gray-900/10 hover:scale-[1.02] transition-all">
              Request Site Visit
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'Projects':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-gray-900">Active Projects</h2>
                <p className="text-gray-500 font-medium">Tracking your landscape transformations.</p>
              </div>
              <button className="p-4 bg-white rounded-2xl border border-gray-100 text-brand-primary font-black text-xs uppercase tracking-widest shadow-sm hover:shadow-md transition-all flex items-center">
                <Plus className="h-4 w-4 mr-2" /> New Request
              </button>
            </div>
            
            <div className="grid gap-8">
              {projects.map((project, i) => (
                <div key={i} className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                    <div className="max-w-md">
                      <div className="flex items-center space-x-3 mb-4">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          project.status === 'In Design' ? 'bg-blue-50 text-blue-600' : 'bg-brand-primary/10 text-brand-primary'
                        }`}>
                          {project.status}
                        </span>
                        <span className="text-gray-400 text-xs font-bold flex items-center">
                          <Clock className="h-3 w-3 mr-1" /> Est. {project.date}
                        </span>
                      </div>
                      <h3 className="text-3xl font-black text-gray-900 mb-4">{project.name}</h3>
                      <p className="text-gray-500 font-medium leading-relaxed">{project.description}</p>
                    </div>
                    
                    <div className="flex-grow max-w-sm">
                      <div className="flex justify-between text-xs font-black mb-3 uppercase tracking-widest text-gray-400">
                        <span>Milestone Progress</span>
                        <span className="text-gray-900">{project.progress}%</span>
                      </div>
                      <div className="h-3 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${project.progress}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-brand-primary rounded-full shadow-[0_0_15px_rgba(46,125,50,0.3)]"
                        ></motion.div>
                      </div>
                      <div className="mt-4 flex -space-x-3 overflow-hidden">
                        {[1, 2, 3].map((_, idx) => (
                          <div key={idx} className="inline-block h-8 w-8 rounded-full ring-4 ring-white bg-gray-100 flex items-center justify-center text-[10px] font-black text-brand-primary">
                            {project.leadDesigner.charAt(0)}
                          </div>
                        ))}
                        <span className="pl-6 text-[10px] font-black text-gray-400 uppercase tracking-widest self-center">Team active</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4">
                      <button 
                        onClick={() => setSelectedProject(project)}
                        className="px-10 py-5 bg-gray-900 text-white rounded-2xl font-black text-sm hover:bg-brand-primary transition-all shadow-xl shadow-gray-900/10 active:scale-95"
                      >
                        Project Details
                      </button>
                      <button className="px-10 py-5 bg-white border border-gray-100 text-gray-900 rounded-2xl font-black text-sm hover:border-brand-primary transition-all active:scale-95">
                        Messages
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'Inquiries':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-gray-900">Your Inquiries</h2>
                <p className="text-gray-500 font-medium">History of your project requests and proposals.</p>
              </div>
            </div>
            <div className="bg-white rounded-[3rem] border border-gray-100 overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Service Request</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Date Sent</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Estimated Budget</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {myInquiries.length > 0 ? myInquiries.map((inq, i) => (
                    <tr key={i} className="group hover:bg-gray-50/50 transition-colors">
                      <td className="px-10 py-8">
                        <p className="font-black text-gray-900 text-lg">{inq.service}</p>
                        <p className="text-gray-400 text-xs font-medium truncate max-w-xs">{inq.message}</p>
                      </td>
                      <td className="px-10 py-8 text-gray-500 font-medium">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2 text-gray-300" />
                          {new Date(inq.date).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <span className="font-black text-gray-900">{inq.budget || 'N/A'}</span>
                      </td>
                      <td className="px-10 py-8">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          inq.status === 'Approved' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                        }`}>
                          {inq.status || 'Received'}
                        </span>
                      </td>
                      <td className="px-10 py-8">
                        <button className="p-4 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-brand-primary hover:border-brand-primary transition-all shadow-sm">
                          <MessageSquare className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={5} className="px-10 py-20 text-center text-gray-400 font-bold">No inquiries found in your history.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        );
      case 'Settings':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-10 border-b border-gray-100">
                <h2 className="text-2xl font-black text-gray-900">Profile Settings</h2>
                <p className="text-gray-500 font-medium">Manage your personal information.</p>
              </div>
              <div className="p-10 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Full Name</label>
                    <input type="text" defaultValue={user?.name} className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-primary outline-none transition-all font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Email Address</label>
                    <input type="email" defaultValue={user?.email} className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-primary outline-none transition-all font-bold" disabled />
                  </div>
                </div>
                <button className="px-10 py-4 bg-brand-primary text-white rounded-2xl font-black shadow-xl shadow-brand-primary/20 hover:scale-105 transition-all">Update Profile</button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm">
                <Shield className="h-8 w-8 text-brand-primary mb-6" />
                <h3 className="text-xl font-black text-gray-900 mb-2">Privacy & Security</h3>
                <p className="text-gray-500 font-medium text-sm mb-6">Manage your password and data preferences.</p>
                <button className="text-brand-primary font-black text-xs uppercase tracking-widest hover:underline">Change Password</button>
              </div>
              <div className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm">
                <CreditCard className="h-8 w-8 text-brand-primary mb-6" />
                <h3 className="text-xl font-black text-gray-900 mb-2">Billing Details</h3>
                <p className="text-gray-500 font-medium text-sm mb-6">View invoices and payment history.</p>
                <button className="text-brand-primary font-black text-xs uppercase tracking-widest hover:underline">View Invoices</button>
              </div>
            </div>
          </motion.div>
        );
      default:
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-brand-primary p-10 rounded-[2.5rem] text-white shadow-2xl shadow-brand-primary/20 relative overflow-hidden group">
                <div className="relative z-10">
                  <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-2">Premium Client</p>
                  <h3 className="text-4xl font-black mb-8 leading-tight">Welcome,<br />{user?.name.split(' ')[0]}</h3>
                  <Link to="/services" className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl text-brand-accent font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all">
                    Plan Garden <ChevronRight className="h-4 w-4 ml-2" />
                  </Link>
                </div>
                <Leaf className="absolute -right-12 -bottom-12 h-64 w-64 text-white/5 rotate-12 group-hover:scale-110 group-hover:rotate-0 transition-all duration-700" />
              </div>
              
              <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-center relative overflow-hidden group">
                <div className="relative z-10">
                  <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">In Progress</p>
                  <p className="text-5xl font-black text-gray-900 tracking-tighter">02</p>
                  <p className="mt-4 text-brand-primary font-black text-[10px] uppercase tracking-widest flex items-center">
                    Projects <ArrowRight className="h-3 w-3 ml-2 group-hover:translate-x-2 transition-transform" />
                  </p>
                </div>
                <div className="absolute top-0 right-0 p-8 text-gray-50">
                  <Briefcase className="h-24 w-24" />
                </div>
              </div>

              <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-center relative overflow-hidden group">
                <div className="relative z-10">
                  <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">Next Visit</p>
                  <p className="text-5xl font-black text-gray-900 tracking-tighter">Apr 05</p>
                  <p className="mt-4 text-blue-500 font-black text-[10px] uppercase tracking-widest flex items-center">
                    Maintenance <ArrowRight className="h-3 w-3 ml-2 group-hover:translate-x-2 transition-transform" />
                  </p>
                </div>
                <div className="absolute top-0 right-0 p-8 text-gray-50">
                  <Calendar className="h-24 w-24" />
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-[3rem] p-12 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-black text-gray-900">Activity Stream</h3>
                  <button className="text-[10px] font-black text-brand-primary uppercase tracking-widest hover:underline">View History</button>
                </div>
                <div className="space-y-8">
                  {[
                    { title: 'Project Design Approved', detail: 'Backyard Zen Garden V2', time: '2 hours ago', icon: <CheckCircle2 className="h-5 w-5 text-green-500" /> },
                    { title: 'Inquiry Received', detail: 'Monthly Maintenance Plan', time: '1 day ago', icon: <MessageSquare className="h-5 w-5 text-blue-500" /> },
                    { title: 'New Document Uploaded', detail: 'Plant Selection Guide', time: '3 days ago', icon: <FileText className="h-5 w-5 text-purple-500" /> }
                  ].map((update, i) => (
                    <div key={i} className="flex items-start space-x-6">
                      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                        {update.icon}
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between">
                          <p className="font-black text-gray-900">{update.title}</p>
                          <span className="text-[10px] font-bold text-gray-400 uppercase">{update.time}</span>
                        </div>
                        <p className="text-sm font-medium text-gray-500">{update.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-900 rounded-[3rem] p-12 text-white relative overflow-hidden group flex flex-col justify-between">
                <div className="relative z-10">
                  <span className="px-4 py-1.5 bg-brand-primary/20 text-brand-primary rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">
                    Dedicated Support
                  </span>
                  <h3 className="text-4xl font-black mb-6 leading-tight">Elite Design<br />Concierge</h3>
                  <p className="text-white/60 font-medium text-lg leading-relaxed mb-10 max-w-sm">Your dedicated project consultant is available for real-time consultation.</p>
                </div>
                <button className="relative z-10 w-full py-5 bg-brand-primary text-white rounded-2xl font-black shadow-2xl shadow-brand-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center group-hover:shadow-brand-primary/40">
                  <MessageSquare className="h-5 w-5 mr-3" /> Start Consultation
                </button>
                <div className="absolute top-0 right-0 w-80 h-80 bg-brand-primary/20 rounded-full blur-[100px] -mr-40 -mt-40 group-hover:bg-brand-primary/30 transition-all duration-1000"></div>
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
        fixed lg:static inset-y-0 left-0 z-[70] w-80 bg-white border-r border-gray-100 p-10 flex flex-col 
        transition-transform duration-300 lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex items-center justify-between mb-20">
          <Link to="/" className="flex items-center space-x-3">
            <div className="p-3 bg-brand-primary rounded-[1.2rem] shadow-lg shadow-brand-primary/20">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <span className="text-3xl font-black tracking-tighter text-gray-900">GreenHub</span>
          </Link>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors">
            <X className="h-6 w-6 text-gray-900" />
          </button>
        </div>

        <nav className="flex-grow space-y-4">
          {[
            { id: 'Overview', icon: <LayoutDashboard className="h-5 w-5" /> },
            { id: 'Projects', icon: <Briefcase className="h-5 w-5" /> },
            { id: 'Inquiries', icon: <MessageSquare className="h-5 w-5" /> },
            { id: 'Settings', icon: <Settings className="h-5 w-5" /> }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center space-x-4 px-8 py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest transition-all ${
                activeTab === item.id 
                  ? 'bg-brand-primary text-white shadow-2xl shadow-brand-primary/30' 
                  : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              <span>{item.id}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-10 border-t border-gray-50">
          <button onClick={handleLogout} className="w-full flex items-center space-x-4 px-8 py-5 text-gray-400 hover:text-red-500 font-black text-sm uppercase tracking-widest transition-all">
            <LogOut className="h-5 w-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-grow p-6 lg:p-16 overflow-y-auto w-full">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 mt-16 lg:mt-0">
          <div>
            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tighter">{activeTab}</h1>
            <p className="text-gray-500 font-medium text-lg mt-2">Elite Landscape Command Center</p>
          </div>
          <div className="flex items-center space-x-4 lg:space-x-6">
            <button className="relative p-4 bg-white rounded-2xl border border-gray-100 text-gray-400 hover:text-brand-primary transition-all shadow-sm group">
              <Bell className="h-6 w-6" />
              <span className="absolute top-3 right-3 w-3 h-3 bg-red-500 border-4 border-white rounded-full"></span>
            </button>
            <div className="flex items-center space-x-4 bg-white p-2 pr-4 lg:pr-8 rounded-[1.5rem] border border-gray-100 shadow-sm">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-brand-primary text-white rounded-2xl flex items-center justify-center font-black text-lg shadow-lg shadow-brand-primary/20">
                {user?.name?.charAt(0)}
              </div>
              <div className="hidden sm:block">
                <p className="font-black text-gray-900 text-sm">{user?.name}</p>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Premium Partner</p>
              </div>
            </div>
          </div>
        </header>

        {renderContent()}

        {/* Project Details Modal */}
        {selectedProject && (
          <ProjectDetailsModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </main>
    </div>
  );
};

export default ClientDashboard;
