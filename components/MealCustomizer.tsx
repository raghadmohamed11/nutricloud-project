"use client";

import React, { useState, useMemo } from 'react';
import { PROTEINS, CARBS, VEGGIES, Ingredient } from '../constants/nutrition';
import { Activity, Zap, Flame, Droplet, Calendar, RefreshCcw } from 'lucide-react';

export default function MealCustomizer({ onAddToCart }: { onAddToCart: (name: string, price: number) => void }) {
  const [protein, setProtein] = useState<Ingredient>(PROTEINS[0]);
  const [carb, setCarb] = useState<Ingredient>(CARBS[0]);
  const [veg, setVeg] = useState<Ingredient>(VEGGIES[0]);
  const [carbGrams, setCarbGrams] = useState(150);

  const macros = useMemo(() => {
    const carbFactor = carbGrams / 100;
    return {
      calories: Math.round(protein.calories + (carb.calories * carbFactor) + veg.calories),
      protein: Math.round(protein.protein + (carb.protein * carbFactor) + veg.protein),
      carbs: Math.round(protein.carbs + (carb.carbs * carbFactor) + veg.carbs),
      fats: Math.round(protein.fats + (carb.fats * carbFactor) + veg.fats),
    };
  }, [protein, carb, veg, carbGrams]);

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 lg:p-12 max-w-6xl mx-auto border border-sage-100">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Configuration Side */}
        <div className="lg:col-span-8 space-y-10">
          <section>
            <h3 className="text-lg font-bold text-sage-900 mb-4 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-sage-500 rounded-full" />
              1. Select Your Protein
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PROTEINS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setProtein(p)}
                  className={`p-6 rounded-2xl text-left border-2 transition-all group ${
                    protein.id === p.id ? 'border-sage-500 bg-sage-50' : 'border-slate-100 hover:border-sage-200'
                  }`}
                >
                  <p className="font-bold text-sage-900 mb-1">{p.name}</p>
                  <p className="text-xs text-slate-500">{p.protein}g Protein / 100g</p>
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-lg font-bold text-sage-900 mb-4 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-sage-500 rounded-full" />
              2. Base & Carbs
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {CARBS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCarb(c)}
                  className={`p-6 rounded-2xl text-left border-2 transition-all ${
                    carb.id === c.id ? 'border-sage-500 bg-sage-50' : 'border-slate-100 hover:border-sage-200'
                  }`}
                >
                  <p className="font-bold text-sage-900 mb-1">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.carbs}g Carbs / 100g</p>
                </button>
              ))}
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl">
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Portion Size (Carbs)</label>
                <span className="bg-sage-900 text-white px-4 py-1 rounded-full text-sm font-bold">{carbGrams}g</span>
              </div>
              <input 
                type="range" min="50" max="400" step="10" value={carbGrams}
                onChange={(e) => setCarbGrams(Number(e.target.value))}
                className="w-full h-2 bg-sage-200 rounded-lg appearance-none cursor-pointer accent-sage-500"
              />
            </div>
          </section>

          <section>
            <h3 className="text-lg font-bold text-sage-900 mb-4 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-sage-500 rounded-full" />
              3. Greens & Sides
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {VEGGIES.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVeg(v)}
                  className={`p-6 rounded-2xl text-left border-2 transition-all ${
                    veg.id === v.id ? 'border-sage-500 bg-sage-50' : 'border-slate-100 hover:border-sage-200'
                  }`}
                >
                  <p className="font-bold text-sage-900 mb-1">{v.name}</p>
                  <p className="text-xs text-slate-500">Fiber Rich</p>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Macro Card */}
        <div className="lg:col-span-4">
          <div className="bg-sage-900 rounded-[2rem] p-8 text-white sticky top-28 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sage-500/10 rounded-full -mr-16 -mt-16 blur-2xl" />
            
            <h4 className="text-xl font-bold mb-8 flex items-center gap-2">
              <Activity className="text-sage-400" size={20} /> Your Nutrition
            </h4>

            <div className="space-y-8 mb-10">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-sage-400 text-sm font-medium mb-1 flex items-center gap-2">
                    <Flame size={14} /> Energy
                  </p>
                  <p className="text-4xl font-black">{macros.calories}<span className="text-lg ml-1 text-sage-400">kcal</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <MacroStat label="Protein" value={macros.protein} color="bg-sage-500" icon={<Zap size={12}/>} />
                <MacroStat label="Carbohydrates" value={macros.carbs} color="bg-blue-400" icon={<Activity size={12}/>} />
                <MacroStat label="Healthy Fats" value={macros.fats} color="bg-burnt-500" icon={<Droplet size={12}/>} />
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={() => onAddToCart("Custom Meal", 18)}
                className="w-full bg-burnt-500 hover:bg-burnt-600 text-white font-bold py-5 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 group"
              >
                Add to Cart <Calendar size={18} className="group-hover:rotate-12 transition-transform" />
              </button>
              <button className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 text-sm border border-white/10">
                <RefreshCcw size={16} /> Quick One-Click Reorder
              </button>
            </div>

            <p className="text-center text-sage-500 text-[10px] mt-6 leading-tight">
              Values are estimates based on standard clinical raw weight measurements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MacroStat({ label, value, color, icon }: { label: string, value: number, color: string, icon: React.ReactNode }) {
  return (
    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-bold text-sage-400 uppercase flex items-center gap-2">
          {icon} {label}
        </span>
        <span className="text-sm font-bold">{value}g</span>
      </div>
      <div className="w-full bg-white/10 rounded-full h-1">
        <div 
          className={`h-1 rounded-full transition-all duration-700 ${color}`} 
          style={{ width: `${Math.min((value/100)*100, 100)}%` }} 
        />
      </div>
    </div>
  );
}
