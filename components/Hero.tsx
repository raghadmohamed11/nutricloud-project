"use client";

import React from 'react';
import { ArrowRight, Leaf, Shield, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-white pt-32 pb-24 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-sage-50 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 bg-sage-100 rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto relative">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 space-y-12 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-sage-50 text-sage-700 rounded-full text-sm font-black tracking-wide animate-fade-in shadow-sm border border-sage-100">
              <Leaf size={18} className="text-sage-500" /> CLINICAL-GRADE NUTRITION
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black text-sage-900 tracking-tighter leading-[0.9] lg:leading-[0.85]">
              Fuel Your <span className="text-sage-500 italic">Health</span>,<br /> 
              Built by You.
            </h1>
            
            <p className="text-slate-600 text-xl lg:text-2xl max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              NutriCloud is the premier cloud kitchen for therapeutic performance. Precision-engineered meals for athletes and chronic care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button 
                onClick={() => document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-sage-900 text-white px-12 py-6 rounded-[2rem] font-black text-xl hover:bg-sage-700 transition-all shadow-2xl hover:shadow-sage-200 flex items-center justify-center gap-3 group"
              >
                Build Your Meal <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-12 py-6 rounded-[2rem] font-black text-xl text-sage-900 border-4 border-slate-100 hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
              >
                View Plans <CheckCircle size={24} className="text-sage-300" />
              </button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-8 pt-4">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-sage-900 leading-none">98%</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Goal Success</span>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div className="flex flex-col">
                <span className="text-3xl font-black text-sage-900 leading-none">24h</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Fresh Delivery</span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-sage-200 to-transparent rounded-[3rem] blur-3xl opacity-20 animate-pulse" />
            <div className="relative">
               <img 
                src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800" 
                alt="NutriCloud Meal" 
                className="rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(58,68,62,0.3)] border-[12px] border-white object-cover aspect-[4/5] transform hover:rotate-1 transition-transform duration-700"
              />
              
              {/* Floating Badge 1 */}
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2.5rem] shadow-2xl flex items-center gap-5 border border-sage-50 animate-bounce-slow">
                <div className="w-14 h-14 bg-burnt-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-burnt-200">
                  <Shield size={28} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-black uppercase tracking-[0.2em]">Safety Protocol</p>
                  <p className="text-sage-900 font-black text-xl tracking-tight">Doctor Approved</p>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute top-10 -right-10 bg-white/90 backdrop-blur-xl p-6 rounded-[2rem] shadow-xl border border-white/50 animate-pulse">
                 <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-ping" />
                    <span className="text-sm font-black text-sage-900">LIVE MACRO TRACKER</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
