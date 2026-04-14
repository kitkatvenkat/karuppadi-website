import React, { useState } from 'react';
import { Input, Button } from '../components_2/ui';
import { Mail, Lock, User, Eye, EyeOff, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from '../components_2/figma/ImageWithFallback';

interface AuthProps {
  onLogin: (role: 'Admin' | 'User') => void;
  currentPage: 'login' | 'register' | 'forgot-password';
  setCurrentPage: (page: 'login' | 'register' | 'forgot-password') => void;
}

export const AuthPages: React.FC<AuthProps> = ({ onLogin, currentPage, setCurrentPage }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);

  const authImage = "https://images.unsplash.com/photo-1760921678729-9658c8b792bb?q=80&w=1200";

  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="min-h-screen bg-white flex overflow-hidden">
      {/* Left side: Visuals */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#F0EAD6] items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <ImageWithFallback 
            src={authImage} 
            alt="Warehouse" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#D67D3E]/40 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-lg text-[#4A4A4A]">
          <div className="w-20 h-20 bg-[#D67D3E] rounded-3xl flex items-center justify-center text-white font-bold text-4xl mb-8 shadow-2xl shadow-[#D67D3E]/40 rotate-3 hover:rotate-0 transition-transform duration-500">
            S
          </div>
          <h1 className="text-5xl font-black mb-6 leading-tight">Reliable Trading, <br/><span className="text-[#D67D3E]">Simplified.</span></h1>
          <p className="text-xl opacity-80 mb-10">Empowering wholesale businesses with seamless inventory management and trade logistics since 1995.</p>
          
          <div className="space-y-4">
            {['Verified Traders', 'Real-time Inventory', 'Bulk Order Support'].map((text, i) => (
              <div key={i} className="flex items-center gap-3 font-medium">
                <CheckCircle2 className="text-[#D67D3E]" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#D67D3E]/10 rounded-full blur-3xl" />
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#F0EAD6]/50 rounded-full blur-3xl" />
      </div>

      {/* Right side: Forms */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 sm:p-12 lg:p-20 bg-[#FEF9F3]">
        <div className="w-full max-w-md mx-auto">
          <AnimatePresence mode="wait">
            {currentPage === 'login' && (
              <motion.div
                key="login"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-[#4A4A4A] mb-2">Welcome Back</h2>
                  <p className="text-gray-500">
                    {isAdminLogin ? 'Enter your admin credentials to access the portal.' : 'Log in to your wholesale account.'}
                  </p>
                </div>

                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(isAdminLogin ? 'Admin' : 'User'); }}>
                  <Input 
                    label="Email Address"
                    placeholder="name@example.com"
                    icon={Mail}
                    required
                  />
                  <div className="relative">
                    <Input 
                      label="Password"
                      placeholder="••••••••"
                      icon={Lock}
                      type={showPassword ? 'text' : 'password'}
                      required
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-[38px] text-gray-400 hover:text-[#D67D3E]"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="relative flex items-center">
                        <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded checked:bg-[#D67D3E] checked:border-[#D67D3E] transition-all" />
                        <CheckCircle2 className="absolute w-3 h-3 text-white left-1 opacity-0 peer-checked:opacity-100 pointer-events-none" />
                      </div>
                      <span className="text-sm text-gray-600 group-hover:text-[#4A4A4A]">Remember me</span>
                    </label>
                    <button 
                      type="button" 
                      onClick={() => setCurrentPage('forgot-password')}
                      className="text-sm text-[#D67D3E] font-semibold hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <Button fullWidth size="lg" type="submit" className="h-12 text-lg">
                    {isAdminLogin ? 'Login as Admin' : 'Sign In'}
                  </Button>
                </form>

                <div className="mt-10 pt-8 border-t border-gray-200 flex flex-col gap-6 text-center">
                  {!isAdminLogin && (
                    <p className="text-sm text-gray-600">
                      New to Sri Ram Traders?{' '}
                      <button 
                        onClick={() => setCurrentPage('register')}
                        className="text-[#D67D3E] font-bold hover:underline"
                      >
                        Create an account
                      </button>
                    </p>
                  )}
                  
                  <button 
                    onClick={() => setIsAdminLogin(!isAdminLogin)}
                    className="inline-flex items-center justify-center px-4 py-2 border-2 border-gray-200 rounded-full text-xs text-gray-500 hover:border-[#D67D3E] hover:text-[#D67D3E] transition-all uppercase tracking-widest font-bold"
                  >
                    {isAdminLogin ? '← Back to User Login' : 'Admin Portal Access →'}
                  </button>
                </div>
              </motion.div>
            )}

            {currentPage === 'register' && (
              <motion.div
                key="register"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-[#4A4A4A] mb-2">Join Our Network</h2>
                  <p className="text-gray-500">Start your wholesale journey with us today.</p>
                </div>

                <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onLogin('User'); }}>
                  <Input label="Business/Full Name" placeholder="Sri Ram Agencies" icon={User} required />
                  <Input label="Email Address" placeholder="contact@business.com" icon={Mail} required />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Password" type="password" placeholder="••••••••" icon={Lock} required />
                    <Input label="Confirm" type="password" placeholder="••••••••" icon={Lock} required />
                  </div>

                  <div className="py-2 flex items-start gap-2">
                    <input type="checkbox" required className="mt-1" />
                    <span className="text-xs text-gray-500 leading-relaxed">
                      By registering, you agree to our <span className="text-[#D67D3E] font-medium underline">Terms of Service</span> and <span className="text-[#D67D3E] font-medium underline">Privacy Policy</span>.
                    </span>
                  </div>

                  <Button fullWidth size="lg" type="submit" className="h-12 text-lg">Create Account</Button>
                </form>

                <div className="mt-10 pt-8 border-t border-gray-200 text-center">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <button 
                      onClick={() => setCurrentPage('login')}
                      className="text-[#D67D3E] font-bold hover:underline"
                    >
                      Log in here
                    </button>
                  </p>
                </div>
              </motion.div>
            )}

            {currentPage === 'forgot-password' && (
              <motion.div
                key="forgot"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-[#4A4A4A] mb-2">Reset Password</h2>
                  <p className="text-gray-500">No worries! It happens. Enter your email below.</p>
                </div>

                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setCurrentPage('login'); }}>
                  <Input label="Email Address" placeholder="name@example.com" icon={Mail} required />
                  <Button fullWidth size="lg" type="submit" className="h-12 text-lg">Send Reset Link</Button>
                </form>

                <button 
                  onClick={() => setCurrentPage('login')}
                  className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-[#D67D3E] font-bold mx-auto group"
                >
                  <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" /> Back to Login
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
