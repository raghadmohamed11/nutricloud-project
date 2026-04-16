"use client";

import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, CreditCard, CheckCircle } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export default function CartSidebar({ isOpen, onClose, items, onRemove, onClear }: CartSidebarProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const total = items.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate API call
    setTimeout(() => {
      setIsCheckingOut(false);
      setShowSuccess(true);
      onClear();
      
      // Close sidebar after showing success message briefly
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-sage-900/40 backdrop-blur-sm z-[60] transition-opacity animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] transform transition-transform duration-500 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-8 border-b border-sage-50 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sage-500 rounded-xl flex items-center justify-center text-white">
                <ShoppingBag size={20} />
              </div>
              <h2 className="text-2xl font-black text-sage-900 tracking-tight">Your Cart</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-sage-50 rounded-full transition-colors text-sage-400 hover:text-sage-900"
            >
              <X size={24} />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6 relative">
            {showSuccess ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-white/95 z-10 animate-fade-in p-8">
                <CheckCircle size={64} className="text-sage-500 mb-4 animate-bounce-slow" />
                <h3 className="text-2xl font-black text-sage-900 tracking-tight mb-2">Order Confirmed!</h3>
                <p className="text-slate-500">Your custom nutrition plan is being prepared by our clinical team.</p>
              </div>
            ) : items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                <ShoppingBag size={64} className="text-sage-300" />
                <p className="font-bold text-sage-900 text-lg">Your cart is empty</p>
                <p className="text-sm text-slate-500 max-w-[200px]">Build your first custom meal to get started.</p>
              </div>
            ) : (
              items.map((item, index) => (
                <div 
                  key={`${item.id}-${index}`}
                  className="flex justify-between items-center p-5 rounded-2xl bg-sage-50/50 border border-sage-50 animate-fade-in"
                >
                  <div className="space-y-1">
                    <p className="font-bold text-sage-900">{item.name}</p>
                    <p className="text-sage-500 font-black tracking-tight">${item.price}</p>
                  </div>
                  <button 
                    onClick={() => onRemove(item.id)}
                    className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-8 border-t border-sage-50 bg-slate-50/50 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Total Amount</span>
              <span className="text-3xl font-black text-sage-900 tracking-tighter">${total}</span>
            </div>
            
            <button 
              disabled={items.length === 0 || isCheckingOut || showSuccess}
              onClick={handleCheckout}
              className="w-full bg-sage-900 text-white font-black py-5 rounded-2xl transition-all shadow-xl hover:bg-sage-700 disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-3"
            >
              {isCheckingOut ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : showSuccess ? (
                'Success!'
              ) : (
                <>Secure Checkout <CreditCard className="group-hover:translate-x-1 transition-transform" size={18} /></>
              )}
            </button>
            
            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Standard Clinical Surcharge may apply at checkout
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
