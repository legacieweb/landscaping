import { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Landscape Design',
    message: ''
  });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    
    // Save to localStorage
    const existingInquiries = JSON.parse(localStorage.getItem('greenleaf_inquiries') || '[]');
    const newInquiry = { ...formData, id: Date.now(), date: new Date().toISOString() };
    localStorage.setItem('greenleaf_inquiries', JSON.stringify([...existingInquiries, newInquiry]));
    // Temporarily store current user email for signup flow
    localStorage.setItem('pending_signup_email', formData.email);

    setTimeout(() => setFormState('success'), 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-32 bg-brand-secondary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-primary font-black uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-gray-900 leading-tight"
          >
            Start your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-green-600 italic font-serif lowercase">transformation.</span>
          </motion.h2>
        </div>

        <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
          {/* Contact Info Side */}
          <div className="lg:w-[40%] bg-brand-primary p-12 lg:p-20 text-white relative flex flex-col justify-between">
            <div className="relative z-10">
              <h3 className="text-4xl font-black mb-8 leading-tight">Design Studio</h3>
              <p className="text-white/70 mb-16 text-lg font-medium leading-relaxed">
                Whether you have a specific plan or just a dream, our design experts are ready to collaborate.
              </p>

              <div className="space-y-10">
                <div className="flex items-start space-x-6 group">
                  <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-brand-accent group-hover:text-brand-primary transition-all duration-300">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs font-black uppercase tracking-[0.2em] mb-1">Call Us</p>
                    <p className="text-2xl font-bold tracking-tight">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6 group">
                  <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-brand-accent group-hover:text-brand-primary transition-all duration-300">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs font-black uppercase tracking-[0.2em] mb-1">Email Us</p>
                    <p className="text-2xl font-bold tracking-tight">hello@greenleaf.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6 group">
                  <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-brand-accent group-hover:text-brand-primary transition-all duration-300">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs font-black uppercase tracking-[0.2em] mb-1">Studio</p>
                    <p className="text-2xl font-bold tracking-tight">123 Garden Way, Austin</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full -mr-32 -mt-32 blur-[80px]"></div>
          </div>

          {/* Contact Form Side */}
          <div className="lg:w-[60%] p-12 lg:p-20 bg-white relative">
            <AnimatePresence mode="wait">
              {formState === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <h3 className="text-4xl font-black text-gray-900 mb-4">Message Received!</h3>
                  <p className="text-xl text-gray-500 font-medium mb-12">Your vision has been recorded in our secure vault.</p>
                  
                  <div className="bg-brand-secondary p-10 rounded-[3rem] border border-gray-100 max-w-md w-full">
                    <h4 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Track Your Project</h4>
                    <p className="text-gray-500 font-medium mb-8">Create an account to view your contracts, design updates, and maintenance schedules.</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate('/signup')}
                      className="w-full bg-brand-primary text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center space-x-3 shadow-xl shadow-brand-primary/20"
                    >
                      <UserPlus className="h-5 w-5" />
                      <span>Create Account</span>
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.form 
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-10"
                >
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Full Name</label>
                      <input
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-8 py-5 bg-gray-50 border-2 border-transparent rounded-[1.5rem] focus:bg-white focus:border-brand-primary transition-all outline-none font-bold text-gray-900"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Email Address</label>
                      <input
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-8 py-5 bg-gray-50 border-2 border-transparent rounded-[1.5rem] focus:bg-white focus:border-brand-primary transition-all outline-none font-bold text-gray-900"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Phone Number</label>
                      <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="tel"
                        placeholder="(555) 000-0000"
                        className="w-full px-8 py-5 bg-gray-50 border-2 border-transparent rounded-[1.5rem] focus:bg-white focus:border-brand-primary transition-all outline-none font-bold text-gray-900"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Service Interest</label>
                      <select 
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-8 py-5 bg-gray-50 border-2 border-transparent rounded-[1.5rem] focus:bg-white focus:border-brand-primary transition-all outline-none font-bold text-gray-900 appearance-none"
                      >
                        <option>Landscape Design</option>
                        <option>Hardscaping</option>
                        <option>Garden Installation</option>
                        <option>Maintenance</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Project Vision</label>
                    <textarea
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your dream outdoor space..."
                      className="w-full px-8 py-5 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-brand-primary transition-all outline-none resize-none font-bold text-gray-900"
                    ></textarea>
                  </div>

                  <motion.button
                    disabled={formState === 'sending'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-brand-primary text-white py-6 rounded-[2rem] font-black text-xl flex items-center justify-center space-x-4 shadow-2xl shadow-brand-primary/20 transition-all hover:bg-brand-primary/90 relative overflow-hidden group"
                  >
                    {formState === 'sending' ? (
                      <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Send Your Vision</span>
                        <Send className="h-6 w-6 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300" />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
