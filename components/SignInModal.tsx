"use client";

import React, { useState } from 'react';
import { X, LogIn, Mail, Lock, User } from 'lucide-react';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SignInModal({ isOpen, onClose }: SignInModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      onClose();
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-sage-900/40 backdrop-blur-sm z-[80] transition-opacity animate-fade-in flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal */}
        <div 
          className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-8 pb-6 border-b border-sage-50 relative">
            <div className="absolute top-6 right-6">
              <button 
                onClick={onClose}
                className="p-2 hover:bg-sage-50 rounded-full transition-colors text-sage-400 hover:text-sage-900"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-sage-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-sage-200">
                <LogIn size={20} />
              </div>
              <h2 className="text-2xl font-black text-sage-900 tracking-tight">
                {isSignUp ? 'Create Account' : 'Welcome Back'}
              </h2>
            </div>
            <p className="text-sm text-slate-500 font-medium">
              {isSignUp ? 'Join NutriCloud today.' : 'Please sign in to your NutriCloud account.'}
            </p>
          </div>

          {/* Body */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-sage-400">
                      <User size={18} />
                    </div>
                    <input 
                      type="text" 
                      required={isSignUp}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-sage-100 rounded-xl focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-all outline-none font-medium text-sage-900 placeholder:text-slate-400"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
              )}
              
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-sage-400">
                    <Mail size={18} />
                  </div>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-sage-100 rounded-xl focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-all outline-none font-medium text-sage-900 placeholder:text-slate-400"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-500">Password</label>
                  {!isSignUp && (
                    <a href="#" className="text-xs font-bold text-sage-500 hover:text-sage-700 transition-colors">Forgot?</a>
                  )}
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-sage-400">
                    <Lock size={18} />
                  </div>
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-sage-100 rounded-xl focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-all outline-none font-medium text-sage-900 placeholder:text-slate-400"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-sage-900 text-white font-black py-4 rounded-xl transition-all shadow-xl hover:bg-sage-700 disabled:opacity-70 flex items-center justify-center gap-2 tracking-wide uppercase text-sm"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                isSignUp ? 'Sign Up' : 'Sign In'
              )}
            </button>
            
            <p className="text-center text-sm font-medium text-slate-500">
              {isSignUp ? (
                <>Already have an account? <button type="button" onClick={() => setIsSignUp(false)} className="text-sage-500 font-bold hover:text-sage-700 hover:underline">Sign in</button></>
              ) : (
                <>Don't have an account? <button type="button" onClick={() => setIsSignUp(true)} className="text-sage-500 font-bold hover:text-sage-700 hover:underline">Sign up</button></>
              )}
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
