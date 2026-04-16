"use client";

import React from 'react';
import { Check, ShieldCheck, Zap, Sparkles } from 'lucide-react';

const plans = [
  { 
    id: 'daily', 
    name: 'Daily Flex', 
    price: '45', 
    period: 'day', 
    desc: 'Perfect for busy days or testing the menu.', 
    features: ['3 Meals / Day', 'Wide variety of meals to choose from', 'Standard Nutritional Analysis', 'Next-Day Delivery'],
    buttonColor: 'bg-sage-100 text-sage-900'
  },
  { 
    id: 'weekly', 
    name: 'Weekly Wellness', 
    price: '285', 
    period: 'week', 
    desc: 'Our most popular choice for sustainable health.', 
    features: ['21 Meals (3 / Day)', 'Wide variety of meals to choose from', 'Daily Scheduled Delivery', 'Macro Tracking App Access'], 
    highlight: true,
    buttonColor: 'bg-sage-500 text-white'
  },
  { 
    id: 'monthly', 
    name: 'Monthly Elite', 
    price: '990', 
    period: 'month', 
    desc: 'Total lifestyle transformation for long-term goals.', 
    features: ['90 Meals (3 / Day)', 'Wide variety of meals to choose from', 'Priority Scheduled Delivery', 'Nutritionist Consultation'],
    buttonColor: 'bg-sage-900 text-white'
  },
];

export default function PricingCards({ onAddToCart }: { onAddToCart: (name: string, price: number) => void }) {
  return (
    <section className="bg-sage-50 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-sage-500 font-bold uppercase tracking-widest text-sm">Step 2: Subscription Plans</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-sage-900 mt-4 mb-6 tracking-tight">Flexible Nutrition Subscriptions</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Invest in your health with plans that scale with your goals. Switch or cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col p-12 rounded-[2.5rem] bg-white border-2 transition-all duration-500 group ${
                plan.highlight 
                  ? 'border-sage-500 shadow-2xl scale-105 z-10' 
                  : 'border-transparent shadow-lg hover:border-sage-200'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-burnt-500 text-white px-8 py-2 rounded-full text-sm font-black flex items-center gap-2 shadow-xl animate-bounce-slow">
                  <Zap size={16} fill="white" /> MOST POPULAR
                </div>
              )}
              
              <div className="mb-10">
                <h3 className="text-2xl font-black text-sage-900 mb-4">{plan.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed min-h-[40px]">{plan.desc}</p>
              </div>

              <div className="flex items-baseline gap-1 mb-10">
                <span className="text-5xl font-black text-sage-900 tracking-tighter">${plan.price}</span>
                <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">/{plan.period}</span>
              </div>

              <ul className="space-y-5 mb-12 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-4 text-slate-700 text-sm font-semibold leading-tight">
                    <div className="mt-0.5 p-1 bg-sage-50 rounded-lg">
                      <Check size={14} className="text-sage-500" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => onAddToCart(plan.name, Number(plan.price))}
                className={`w-full py-5 rounded-2xl font-black text-lg transition-all shadow-lg hover:shadow-xl group-hover:-translate-y-1 ${plan.buttonColor}`}
              >
                Get Started Now
              </button>
              
              <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-6">
                Clinical Grade Meals &bull; Safe & Secure
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-8 bg-sage-900/5 p-10 rounded-[2.5rem] border border-sage-100">
           <div className="flex -space-x-4">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-12 h-12 rounded-full border-4 border-white shadow-md" alt="User" />
              ))}
           </div>
           <p className="text-sage-900 font-bold text-center md:text-left">
             Join <span className="text-sage-500 text-xl font-black">5,000+</span> athletes and patients managing their health with NutriCloud.
           </p>
           <button className="flex items-center gap-2 text-sage-900 font-black uppercase tracking-widest text-xs hover:text-sage-500 transition-colors">
             Read Success Stories <ShieldCheck size={18} />
           </button>
        </div>
      </div>
    </section>
  );
}
