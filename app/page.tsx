"use client";

import React, { useState } from 'react';
import Hero from '../components/Hero';
import PersonaSelector from '../components/PersonaSelector';
import PricingCards from '../components/PricingCards';
import MealCustomizer from '../components/MealCustomizer';
import CartSidebar from '../components/CartSidebar';
import SignInModal from '../components/SignInModal';
import { ShoppingCart } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
}

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  const handleAddToCart = (name: string, price: number) => {
    const newItem: CartItem = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      price
    };
    setCartItems(prev => [...prev, newItem]);
    setIsCartOpen(true); // Automatically open cart when item is added
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-sage-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-sage-500 rounded-lg flex items-center justify-center shadow-lg shadow-sage-100">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            <span className="text-xl font-black text-sage-900 tracking-tighter">NutriCloud</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a href="#personas" className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-sage-500 transition-colors">How it Works</a>
            <a href="#plans" className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-sage-500 transition-colors">Subscriptions</a>
            <a href="#builder" className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-sage-500 transition-colors">Meal Builder</a>
            
            {/* Cart Icon */}
            <div 
              className="relative cursor-pointer group p-2 hover:bg-sage-50 rounded-xl transition-all"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart size={20} className="text-sage-900 group-hover:text-sage-500 transition-colors" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-burnt-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-bounce-slow">
                  {cartItems.length}
                </span>
              )}
            </div>

            <button 
              onClick={() => setIsSignInOpen(true)}
              className="bg-sage-900 text-white px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-sage-700 transition-all shadow-xl shadow-sage-100"
            >
              Sign In
            </button>
          </div>
        </div>
      </nav>

      <Hero />
      
      <div id="personas" className="bg-slate-50">
        <PersonaSelector />
      </div>

      <div id="plans">
        <PricingCards onAddToCart={handleAddToCart} />
      </div>

      <section id="builder" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-sage-500 font-bold uppercase tracking-widest text-sm">Step 3: Customization</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-sage-900 mt-4 mb-6 tracking-tight">The Precision Builder</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
              Every gram of protein and carb is calculated in real-time. Precision-engineered nutrition for your specific medical or athletic goals.
            </p>
          </div>
          <MealCustomizer onAddToCart={handleAddToCart} />
        </div>
      </section>

      {/* Cart Sidebar */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onClear={handleClearCart}
      />

      {/* Sign In Modal */}
      <SignInModal 
        isOpen={isSignInOpen} 
        onClose={() => setIsSignInOpen(false)} 
      />

      {/* Footer */}
      <footer className="bg-sage-900 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sage-500 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <span className="text-2xl font-black tracking-tighter">NutriCloud</span>
            </div>
            <p className="text-sage-400 text-sm leading-relaxed font-medium">
              Advanced clinical-grade nutrition for specialized performance and therapeutic needs. Freshly prepared, scientifically measured.
            </p>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-widest text-xs text-sage-500 mb-8">Platform</h4>
            <ul className="text-white text-sm space-y-4 font-bold">
              <li><a href="#builder" className="hover:text-sage-400 transition-colors">Meal Builder</a></li>
              <li><a href="#plans" className="hover:text-sage-400 transition-colors">Subscriptions</a></li>
              <li><a href="#" className="hover:text-sage-400 transition-colors">For Doctors</a></li>
              <li><a href="#" className="hover:text-sage-400 transition-colors">Ingredient Sourcing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-widest text-xs text-sage-500 mb-8">Company</h4>
            <ul className="text-white text-sm space-y-4 font-bold">
              <li><a href="#" className="hover:text-sage-400 transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-sage-400 transition-colors">Kitchen Impact</a></li>
              <li><a href="#" className="hover:text-sage-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-sage-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-widest text-xs text-sage-500 mb-8">Support</h4>
            <ul className="text-white text-sm space-y-4 font-bold">
              <li><a href="#" className="hover:text-sage-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-sage-400 transition-colors">Delivery Areas</a></li>
              <li><a href="#" className="hover:text-sage-400 transition-colors">Contact Clinical Team</a></li>
              <li><a href="#" className="hover:text-sage-400 transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-sage-800 mt-20 pt-10 text-center flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sage-500 text-xs font-bold uppercase tracking-widest">
            &copy; 2026 NutriCloud Kitchens Inc. All rights reserved.
          </p>
          <div className="flex gap-8">
            <span className="text-sage-500 text-xs font-bold uppercase tracking-widest">Twitter</span>
            <span className="text-sage-500 text-xs font-bold uppercase tracking-widest">Instagram</span>
            <span className="text-sage-500 text-xs font-bold uppercase tracking-widest">LinkedIn</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
