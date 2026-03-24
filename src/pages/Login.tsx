import { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Lock, Mail, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      if (email === 'admin@greenleaf.com' && password === 'admin123') {
        localStorage.setItem('current_user', JSON.stringify({ email, role: 'admin', name: 'Admin User' }));
        navigate('/admin');
      } else {
        // Mock client login
        const users = JSON.parse(localStorage.getItem('greenleaf_users') || '[]');
        const user = users.find((u: any) => u.email === email && u.password === password);
        
        if (user) {
          localStorage.setItem('current_user', JSON.stringify(user));
          navigate('/dashboard');
        } else {
          setError('Invalid credentials. Access denied.');
          setIsLoading(false);
        }
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row-reverse overflow-hidden">
      {/* Visual Side */}
      <div className="lg:w-1/2 relative hidden lg:block">
        <img 
          src="https://images.unsplash.com/photo-1590019223936-3f67a47f1b2a?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Modern Pathway"
        />
        <div className="absolute inset-0 bg-brand-primary/60 backdrop-blur-sm flex flex-col justify-center p-24 text-white text-right">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-7xl font-black tracking-tighter leading-none mb-8">
              Welcome <br />
              <span className="text-brand-accent italic font-serif lowercase">back.</span>
            </h2>
            <p className="text-2xl font-medium text-white/80 max-w-md ml-auto">
              Continue your journey to a more beautiful, sustainable outdoor living space.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Form Side */}
      <div className="lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-white">
        <div className="w-full max-w-md">
          <div className="mb-12">
            <Link to="/" className="inline-flex items-center space-x-3 mb-12 group">
              <div className="p-3 bg-brand-primary rounded-2xl group-hover:rotate-12 transition-transform duration-500">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-gray-900">GreenLeaf</span>
            </Link>
            <h1 className="text-5xl font-black text-gray-900 tracking-tight mb-4">Portal Access</h1>
            <p className="text-gray-500 font-bold text-lg">Manage your designs and projects effortlessly.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-3">
              <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-brand-primary transition-colors" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@greenleaf.com"
                  className="w-full pl-16 pr-8 py-5 bg-gray-50 border-2 border-transparent rounded-[1.5rem] focus:bg-white focus:border-brand-primary transition-all outline-none text-gray-900 font-bold"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Password</label>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-brand-primary transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-16 pr-16 py-5 bg-gray-50 border-2 border-transparent rounded-[1.5rem] focus:bg-white focus:border-brand-primary transition-all outline-none text-gray-900 font-bold"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 hover:text-brand-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 text-sm font-bold text-center bg-red-50 py-3 rounded-xl border border-red-100"
              >
                {error}
              </motion.p>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading}
              type="submit"
              className="w-full bg-brand-primary text-white py-6 rounded-[2rem] font-black text-xl flex items-center justify-center space-x-4 shadow-2xl shadow-brand-primary/20 transition-all hover:bg-brand-primary/90 group disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
                </>
              )}
            </motion.button>
          </form>

          <p className="mt-12 text-center text-gray-500 font-bold">
            New here? <Link to="/signup" className="text-brand-primary hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
