'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, setAuthData } from '@/lib/api';

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const validate = () => {
    setError('');
    if (!email || !password) {
      setError('All fields are required');
      return false;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }

    // Password validation for signup
    if (!isLogin) {
      if (password.length < 8) {
        setError('Password must be at least 8 characters long');
        return false;
      }
      if (!/[A-Z]/.test(password)) {
        setError('Password must include at least one uppercase letter');
        return false;
      }
      if (!/[0-9]/.test(password)) {
        setError('Password must include at least one number');
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      if (isLogin) {
        const data = await api.login({ email, password });
        setAuthData(data);
      } else {
        const data = await api.register({ email, password });
        setAuthData(data);
      }
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await api.guestLogin();
      setAuthData(data);
      router.push('/dashboard');
    } catch (err: any) {
      setError('Failed to login as guest.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex flex-col relative overflow-hidden text-foreground selection:bg-neon-green/30">
      {/* Background elements */}
      <div className="absolute top-1/4 -left-[20%] w-[600px] h-[600px] bg-neon-green/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-[20%] w-[600px] h-[600px] bg-neon-blue/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="p-8 relative z-20">
        <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 relative z-10 w-full mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="glass-panel p-8 md:p-10 border border-white/5 rounded-3xl shadow-2xl relative overflow-hidden backdrop-blur-xl bg-black/40">
            {/* Top accent line */}
            <div className={`absolute top-0 left-0 h-1 w-full transition-colors duration-500 ${isLogin ? 'bg-neon-blue' : 'bg-neon-green'}`} />
            
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold tracking-tight mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-gray-400 text-sm">
                {isLogin ? 'Enter your details to track your momentum.' : 'Start transforming your daily habits today.'}
              </p>
            </div>

            <AnimatePresence mode='wait'>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm rounded-lg p-3 mb-6 flex items-center"
                >
                  <p>{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-blue/50 focus:border-neon-blue transition-all"
                  placeholder="name@example.com"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-blue/50 focus:border-neon-blue transition-all"
                  placeholder="••••••••"
                  disabled={isLoading}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full relative py-3.5 px-4 rounded-xl font-bold text-white shadow-lg flex items-center justify-center transition-all ${
                  isLogin 
                    ? 'bg-neon-blue/80 hover:bg-neon-blue disabled:opacity-50' 
                    : 'bg-neon-green/80 hover:bg-neon-green disabled:opacity-50 text-black'
                }`}
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? 'Sign In' : 'Get Started')}
              </button>
            </form>

            <div className="mt-8 flex items-center">
              <div className="flex-1 border-t border-white/10" />
              <div className="mx-4 text-xs tracking-widest text-gray-500 uppercase">or</div>
              <div className="flex-1 border-t border-white/10" />
            </div>

            <div className="mt-8">
              <button
                onClick={handleGuestLogin}
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl font-medium text-white border border-white/20 hover:bg-white/5 transition-all flex items-center justify-center"
              >
                Continue as Guest
              </button>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-400 text-sm">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError('');
                  }}
                  className={`font-semibold transition-colors ${isLogin ? 'text-neon-green hover:text-neon-green/80' : 'text-neon-blue hover:text-neon-blue/80'}`}
                  type="button"
                >
                  {isLogin ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
