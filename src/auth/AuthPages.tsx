import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button } from '../components/ui';
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useAuth } from '../context/AuthContext';

import '../index.css';

/* -------------------- TYPES -------------------- */
type PageType = 'login' | 'register' | 'forgot-password';

type UserType = {
  email: string;
  password: string;
  role: 'ADMIN' | 'USER';
};

/* -------------------- DEFAULT USERS -------------------- */
const defaultUsers: UserType[] = [
  {
    email: 'admin@sriram.com',
    password: 'admin123',
    role: 'ADMIN',
  },
  {
    email: 'user1@sriram.com',
    password: 'user123',
    role: 'USER',
  },
  {
    email: 'user2@sriram.com',
    password: 'user123',
    role: 'USER',
  },
];

/* -------------------- COMPONENT -------------------- */
export const AuthPages: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState<PageType>('login');
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const authImage =
    'https://images.unsplash.com/photo-1760921678729-9658c8b792bb?q=80&w=1200';

  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  /* -------------------- LOGIN HANDLER -------------------- */
  const handleLogin = () => {
    const user = defaultUsers.find(
      (u) => u.email == email && u.password == password
    );

    if (!user) {
      setError('Invalid email or password');
      return;
    }

    setError('');

    // Auth context
    login(user.role);

    // LocalStorage
    localStorage.setItem(
      'auth_user',
      JSON.stringify({
        email: user.email,
        role: user.role,
        isLoggedIn: true,
      })
    );

    // Role-based redirect
    navigate(user.role === 'ADMIN' ? '/admin' : '/user');
  };

  return (
    <div className="min-h-screen bg-white flex overflow-hidden">
      {/* LEFT SIDE */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#F0EAD6] items-center justify-center p-12">
        <div className="absolute inset-0 opacity-40">
          <ImageWithFallback
            src={authImage}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#D67D3E]/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-lg text-[#4A4A4A]">
          <div className="w-20 h-20 bg-[#D67D3E] rounded-3xl flex items-center justify-center text-white font-bold text-4xl mb-8">
            S
          </div>

          <h1 className="text-5xl font-black mb-6">
            Reliable Trading,
            <br />
            <span className="text-[#D67D3E]">Simplified.</span>
          </h1>

          <div className="space-y-4">
            {['Verified Traders', 'Real-time Inventory', 'Bulk Order Support'].map(
              (text) => (
                <div key={text} className="flex items-center gap-3 font-medium">
                  <CheckCircle2 className="text-[#D67D3E]" />
                  <span>{text}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex justify-center items-center bg-[#FEF9F3] p-8">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {currentPage === 'login' && (
              <motion.div
                key="login"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>

                {error && (
                  <p className="text-red-500 text-sm mb-3">{error}</p>
                )}

                <form
                  className="space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleLogin();
                  }}
                >
                  <Input
                    label="Email"
                    icon={Mail}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <div className="relative">
                    <Input
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      icon={Lock}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-[38px]"
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>

                  <Button fullWidth type="submit">
                    Login
                  </Button>
                </form>

                <div className="mt-6 text-center space-y-2">
                  <button
                    onClick={() => setCurrentPage('register')}
                    className="text-sm text-[#D67D3E] font-bold block"
                  >
                    Create New Account
                  </button>

                  <button
                    onClick={() => setCurrentPage('forgot-password')}
                    className="text-sm text-gray-600"
                  >
                    Forgot Password?
                  </button>
                </div>
              </motion.div>
            )}

            {currentPage === 'register' && (
              <motion.div key="register" variants={containerVariants}>
                <h2 className="text-3xl font-bold mb-6">Create Account</h2>

                <form className="space-y-5">
                  <Input label="Name" icon={User} required />
                  <Input label="Email" icon={Mail} required />
                  <Input label="Password" type="password" icon={Lock} required />
                  <Button fullWidth>Create Account</Button>
                </form>

                <button
                  onClick={() => setCurrentPage('login')}
                  className="mt-6 text-sm text-[#D67D3E] font-bold"
                >
                  Already have an account?
                </button>
              </motion.div>
            )}

            {currentPage === 'forgot-password' && (
              <motion.div key="forgot" variants={containerVariants}>
                <h2 className="text-3xl font-bold mb-6">Reset Password</h2>

                <Input label="Email" icon={Mail} required />
                <Button fullWidth className="mt-4">
                  Send Reset Link
                </Button>

                <button
                  onClick={() => setCurrentPage('login')}
                  className="mt-6 flex items-center gap-2 text-sm"
                >
                  <ArrowLeft /> Back to Login
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
