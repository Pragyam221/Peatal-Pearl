import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Lock, User, ChevronLeft, Github, Chrome, Facebook } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AuthPage: React.FC = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleAuth = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            login("user@example.com");
            navigate('/profile');
        }, 1500);
    };

    const socialButtons = [
        { icon: <Chrome size={20} />, label: 'Google', color: 'bg-[#4285F4]' },
        { icon: <Facebook size={20} />, label: 'Facebook', color: 'bg-[#1877F2]' },
        { icon: <Github size={20} />, label: 'Github', color: 'bg-black' },
    ];

    return (
        <div className="min-h-screen bg-bg-cream px-6 py-12">
            <button onClick={() => navigate(-1)} className="mb-8 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-soft text-luxury-dark active:scale-95 transition-transform">
                <ChevronLeft size={20} />
            </button>

            <header className="mb-12">
                <motion.h1
                    key={isSignUp ? 'signup' : 'signin'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-serif text-luxury-dark mb-2"
                >
                    {isSignUp ? 'Create Account' : 'Welcome Back'}
                </motion.h1>
                <p className="text-luxury-dark/40 text-sm">
                    {isSignUp ? 'Join our luxury beauty community' : 'Sign in to your premium account'}
                </p>
            </header>

            <div className="flex space-x-2 bg-white/50 p-1 rounded-2xl mb-8 border border-luxury-dark/5">
                <button
                    onClick={() => setIsSignUp(false)}
                    className={`flex-1 py-3 rounded-[14px] text-xs font-bold uppercase tracking-widest transition-all ${!isSignUp ? 'bg-luxury-dark text-white shadow-premium' : 'text-luxury-dark/40'}`}
                >
                    Sign In
                </button>
                <button
                    onClick={() => setIsSignUp(true)}
                    className={`flex-1 py-3 rounded-[14px] text-xs font-bold uppercase tracking-widest transition-all ${isSignUp ? 'bg-luxury-dark text-white shadow-premium' : 'text-luxury-dark/40'}`}
                >
                    Sign Up
                </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-4 mb-8">
                <AnimatePresence mode="wait">
                    {isSignUp && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-white rounded-2xl border border-luxury-dark/5 shadow-soft flex items-center px-4"
                        >
                            <User size={18} className="text-luxury-dark/20" />
                            <input type="text" placeholder="Full Name" required className="flex-1 p-4 text-sm outline-none" />
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="bg-white rounded-2xl border border-luxury-dark/5 shadow-soft flex items-center px-4">
                    <Mail size={18} className="text-luxury-dark/20" />
                    <input type="email" placeholder="Email Address" required className="flex-1 p-4 text-sm outline-none" />
                </div>

                {isSignUp && (
                    <div className="bg-white rounded-2xl border border-luxury-dark/5 shadow-soft flex items-center px-4">
                        <Phone size={18} className="text-luxury-dark/20" />
                        <input type="tel" placeholder="Phone Number" className="flex-1 p-4 text-sm outline-none" />
                    </div>
                )}

                <div className="bg-white rounded-2xl border border-luxury-dark/5 shadow-soft flex items-center px-4">
                    <Lock size={18} className="text-luxury-dark/20" />
                    <input type="password" placeholder="Password" required className="flex-1 p-4 text-sm outline-none" />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-luxury-dark text-white rounded-3xl font-bold text-xs uppercase tracking-[0.2em] shadow-premium mt-4 flex items-center justify-center space-x-3 active:scale-[0.98] transition-transform"
                >
                    {loading ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full" />
                    ) : (
                        <span>{isSignUp ? 'Sign Up' : 'Sign In'}</span>
                    )}
                </button>
            </form>

            <div className="relative mb-8">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-luxury-dark/5"></div></div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest text-luxury-dark/20"><span className="bg-bg-cream px-4">Or continue with</span></div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                {socialButtons.map((btn) => (
                    <button
                        key={btn.label}
                        onClick={handleAuth}
                        className="h-14 bg-white rounded-2xl flex items-center justify-center border border-luxury-dark/5 shadow-soft hover:bg-luxury-dark/5 transition-colors active:scale-95"
                    >
                        {btn.icon}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default AuthPage;
