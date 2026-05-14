import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import CheckoutModal from './CheckoutModal';
import { useState } from 'react';

const CartSidebar = () => {
  const { cartItems, isCartOpen, setIsCartOpen, cartCount, updateQuantity, removeFromCart } = useCart();
  const { language } = useLanguage();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const total = cartItems.reduce((acc, item) => acc + (parseInt(item.price) * (item.quantity || 1)), 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[210] flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <ShoppingCart size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-display font-black text-slate-900">
                    {language === 'EN' ? 'Your Cart' : 'तुमची टोपली'}
                  </h2>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">
                    {cartCount} {language === 'EN' ? 'Items Selected' : 'वस्तू निवडल्या'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {cartItems.length > 0 ? (
                cartItems.map((item, index) => (
                  <motion.div
                    key={`${item.id}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-4 p-4 bg-slate-50 rounded-[1.5rem] border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-500"
                  >
                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white shrink-0 border border-slate-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{item.name}</h3>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{item.category}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-primary font-black">₹{item.price * (item.quantity || 1)}</span>
                        <div className="flex items-center gap-3 bg-white rounded-lg border border-slate-100 px-2 py-1">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="text-slate-400 hover:text-primary font-black text-sm px-1"
                          >
                            -
                          </button>
                          <span className="text-xs font-black text-slate-700">{item.quantity || 1}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="text-slate-400 hover:text-primary font-black text-sm px-1"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                    <ShoppingCart size={40} />
                  </div>
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
                    {language === 'EN' ? 'Cart is empty' : 'टोपली रिकामी आहे'}
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-8 bg-slate-50 border-t border-slate-100 space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">
                      {language === 'EN' ? 'Subtotal' : 'एकूण रक्कम'}
                    </p>
                    <p className="text-3xl font-display font-black text-slate-900">₹{total}</p>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold max-w-[120px] text-right">
                    Taxes and shipping calculated at checkout
                  </p>
                </div>
                <button 
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full btn-primary !py-5 flex items-center justify-center gap-3 shadow-2xl shadow-primary/20 group"
                >
                  <span>{language === 'EN' ? 'Checkout' : 'खरेदी करा'}</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>

          <AnimatePresence>
            {isCheckoutOpen && (
              <CheckoutModal 
                isOpen={isCheckoutOpen} 
                onClose={() => setIsCheckoutOpen(false)} 
              />
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
