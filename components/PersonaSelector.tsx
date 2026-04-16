"use client";

import React, { useState } from 'react';
import { Heart, Activity, Dumbbell, Apple, CheckCircle2 } from 'lucide-react';

const personas = [
  { 
    id: 'athlete', 
    name: 'Athlete', 
    icon: <Dumbbell />, 
    desc: 'High protein & carb loading for peak performance and muscle recovery.', 
    color: 'bg-blue-50 text-blue-600',
    border: 'hover:border-blue-400'
  },
  { 
    id: 'diabetic', 
    name: 'Diabetic', 
    icon: <Activity />, 
    desc: 'Low Glycemic Index (GI) meals focused on blood sugar stability.', 
    color: 'bg-orange-50 text-orange-600',
    border: 'hover:border-orange-400'
  },
  { 
    id: 'heart', 
    name: 'Heart Patient', 
    icon: <Heart />, 
    desc: 'Low sodium, zero trans-fats, and heart-healthy Omega-3 focus.', 
    color: 'bg-red-50 text-red-600',
    border: 'hover:border-red-400'
  },
  { 
    id: 'healthy', 
    name: 'General Healthy', 
    icon: <Apple />, 
    desc: 'Balanced micronutrients for sustainable energy and wellness.', 
    color: 'bg-sage-50 text-sage-600',
    border: 'hover:border-sage-400'
  },
];

export default function PersonaSelector() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <span className="text-sage-500 font-bold uppercase tracking-widest text-sm">Step 1: Your Profile</span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-sage-900 mt-4 mb-6 tracking-tight">Personalize Your Plate</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
          Select your health profile and our engine will tailor ingredient recommendations and portions to your specific therapeutic or performance needs.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {personas.map((persona) => (
          <button
            key={persona.id}
            onClick={() => setSelected(persona.id)}
            className={`group relative p-10 rounded-[2.5rem] border-2 transition-all duration-500 text-left overflow-hidden ${
              selected === persona.id 
                ? 'border-sage-900 bg-white shadow-2xl scale-105' 
                : `border-slate-100 bg-white hover:shadow-xl ${persona.border}`
            }`}
          >
            {selected === persona.id && (
              <div className="absolute top-6 right-6 text-sage-500 animate-fade-in">
                <CheckCircle2 size={24} fill="currentColor" className="text-white" />
              </div>
            )}
            
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 ${persona.color}`}>
              {React.cloneElement(persona.icon as React.ReactElement, { size: 32 })}
            </div>
            
            <h3 className="text-2xl font-black text-sage-900 mb-3">{persona.name}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              {persona.desc}
            </p>
            
            <div className={`text-xs font-bold uppercase tracking-wider transition-colors ${
              selected === persona.id ? 'text-sage-900' : 'text-slate-400 group-hover:text-sage-500'
            }`}>
              {selected === persona.id ? 'Profile Selected' : 'Select Profile'}
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="mt-16 text-center animate-fade-in">
          <button 
            onClick={() => document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-sage-900 text-white px-10 py-5 rounded-2xl font-bold hover:bg-sage-700 transition-all shadow-xl inline-flex items-center gap-2 group"
          >
            Next: Choose Subscription <CheckCircle2 size={20} className="group-hover:scale-110 transition-transform" />
          </button>
        </div>
      )}
    </section>
  );
}
