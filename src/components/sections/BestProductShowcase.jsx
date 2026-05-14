import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, ShieldCheck, Leaf, Star, ArrowRight, X } from 'lucide-react';
import { CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';
import ProductCard from '../shared/ProductCard';
import { AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { QuickViewModal } from './Products';
import logo from '../../assets/logo.png';

const BestProductShowcase = () => {
  const { language } = useLanguage();
  const { setIsProductModalOpen } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    setIsProductModalOpen(!!selectedProduct);
  }, [selectedProduct, setIsProductModalOpen]);

  const items = CONTENT[language].bestSellers;

  // Map icons to badges
  const badgeIcons = {
    "Best Seller": Award,
    "Fresh": Zap,
    "Organic": Leaf,
    "Pure Milk": ShieldCheck
  };

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      {/* Milk Splash Background Decoration */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4"></div>

      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-primary font-bold tracking-widest uppercase text-sm mb-4 inline-block px-4 py-1 bg-primary/10 rounded-full"
            >
              {language === 'EN' ? 'Customer Favorites' : 'ग्राहकांची आवड'}
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900"
            >
              {language === 'EN' ? 'Best Selling' : 'सर्वात' } <span className="text-primary">{language === 'EN' ? 'Products' : 'विकली जाणारी'}</span>
            </motion.h2>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const productsSection = document.getElementById('products');
              if (productsSection) {
                productsSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="group flex items-center gap-3 text-slate-900 font-bold border-b-2 border-primary pb-2 transition-all hover:text-primary"
          >
            {language === 'EN' ? 'View Full Store' : 'संपूर्ण स्टोअर पहा'}
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {items.map((item, i) => {
            const product = CONTENT[language].products.find(p => p.id === item.id);
            if (!product) return null;

            return (
              <ProductCard
                key={item.id}
                product={product}
                language={language}
                onQuickView={setSelectedProduct}
              />
            );
          })}
        </div>

        <AnimatePresence>
          {selectedProduct && (
            <QuickViewModal
              product={selectedProduct}
              language={language}
              onClose={() => setSelectedProduct(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BestProductShowcase;
