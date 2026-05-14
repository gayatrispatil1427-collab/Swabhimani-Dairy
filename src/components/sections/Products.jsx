import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Eye, Star, X, Check, Heart, Plus, ArrowRight, Sparkles, Search } from 'lucide-react';
import { CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';

import { useCart } from '../../context/CartContext';

import ProductCard from '../shared/ProductCard';
import { rtdb } from '../../firebase';
import { ref as rtdbRef, onValue } from 'firebase/database';

export const QuickViewModal = ({ product, onClose, language }) => {
  const { addToCart, favorites, toggleFavorite } = useCart();
  const isLiked = favorites.includes(product.id);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
      />
      <motion.div
        layoutId={`product-${product.id}`}
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 50 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-6xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row z-10 ring-1 ring-slate-100 max-h-[90vh] lg:h-[80vh] lg:max-h-[800px]"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 md:top-10 md:right-10 w-12 h-12 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center text-slate-500 hover:bg-red-50 hover:text-red-500 transition-all z-[30] shadow-xl border border-slate-100 group"
        >
          <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>

        <div className="w-full lg:w-[50%] h-[400px] lg:h-full relative bg-[#f8fafc] flex items-center justify-center p-8 lg:p-12 shrink-0 overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,86,179,0.08)_0%,transparent_70%)]"
          />
          <motion.img
            initial={{ scale: 1.1, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.12)] relative z-10"
          />
          <div className="absolute top-8 left-8 z-20">
            <span className="bg-white/95 backdrop-blur-xl text-primary text-[10px] font-black uppercase tracking-[0.3em] px-6 py-3 rounded-2xl shadow-xl border border-white/50">
              {product.badge}
            </span>
          </div>
        </div>

        <div className="w-full lg:w-[50%] p-8 md:p-12 lg:p-16 flex flex-col justify-start overflow-y-auto custom-scrollbar bg-white">
          <div className="max-w-md w-full">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <span className="px-3 py-1 bg-primary/10 text-primary text-[9px] font-black rounded-full uppercase tracking-widest">
                  {product.category}
                </span>
                <div className="flex items-center gap-1 text-amber-400">
                  <Star size={14} fill="currentColor" />
                  <span className="text-xs font-black text-slate-400 tracking-widest">{product.rating}</span>
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-display font-black text-slate-900 mb-4 md:mb-6 leading-tight pr-12">
                {product.name}
              </h2>

              <p className="text-slate-500 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 md:mb-10 font-medium">
                {product.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-8 mb-8 md:mb-12">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-1">Price Value</span>
                  <span className="text-2xl sm:text-4xl font-display font-black text-primary">₹{product.price}</span>
                </div>
                <div className="hidden sm:block h-12 w-px bg-slate-100"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-1">Availability</span>
                  <span className="text-base sm:text-lg font-bold text-secondary flex items-center gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                    {language === 'EN' ? 'In Stock' : 'स्टॉकमध्ये'}
                  </span>
                </div>
              </div>

              {/* Features & Quantity Grid */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3 border border-slate-100">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                    <Check size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">Purity</p>
                    <p className="text-xs font-bold text-slate-700">100% PURE</p>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3 border border-slate-100">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                    <Check size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">Delivery</p>
                    <p className="text-xs font-bold text-slate-700">FRESH DAILY</p>
                  </div>
                </div>
              </div>

              <div className="mb-10">
                <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.2em] mb-4 ml-1">{language === 'EN' ? 'Adjust Quantity' : 'प्रमाण निवडा'}</p>
                <div className="flex items-center gap-8">
                  <div className="flex items-center gap-1 bg-slate-50 p-1.5 rounded-full border border-slate-100 shadow-inner">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:scale-105 active:scale-90 transition-all shadow-md shadow-primary/20"
                    >
                      <span className="text-xl font-black leading-none mb-1">-</span>
                    </button>
                    <span className="w-12 text-center font-display font-black text-xl text-slate-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:scale-105 active:scale-90 transition-all shadow-md shadow-primary/20"
                    >
                      <span className="text-xl font-black leading-none">+</span>
                    </button>
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest mb-1.5">{language === 'EN' ? 'Total Price' : 'एकूण किंमत'}</p>
                    <p className="text-3xl font-display font-black text-primary tracking-tight">₹{(parseInt(product.price.toString().replace(/[^0-9]/g, '')) || 0) * quantity}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => {
                    for (let i = 0; i < quantity; i++) addToCart(product);
                    onClose();
                  }}
                  className="flex-[2] bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white !py-5 rounded-[1.5rem] flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(0,86,179,0.25)] hover:shadow-[0_25px_50px_rgba(0,86,179,0.35)] transition-all duration-500 font-black uppercase tracking-widest text-[13px] group active:scale-95"
                >
                  <ShoppingCart size={22} className="group-hover:rotate-12 transition-transform" />
                  <span>{language === 'EN' ? 'Add to Cart' : 'कार्टमध्ये जोडा'}</span>
                </button>
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="flex-1 bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-[1.5rem] flex items-center justify-center transition-all duration-500 group border border-slate-100 hover:border-rose-100"
                >
                  <Heart size={26} className={`transition-all duration-500 ${isLiked ? 'fill-rose-500 text-rose-500' : 'group-hover:scale-110'}`} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Products = () => {
  const { language } = useLanguage();
  const { setIsProductModalOpen } = useCart();
  const staticProducts = CONTENT[language].products;
  const categories = CONTENT[language].productCategories;

  const [dbProducts, setDbProducts] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!rtdb) return;
    const productsRef = rtdbRef(rtdb, 'products');
    const unsubscribe = onValue(productsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const items = Object.entries(data).map(([id, val]) => ({
          id,
          ...val
        }));
        setDbProducts(items);
      } else {
        setDbProducts([]);
      }
    }, (error) => {
      console.error("Website RTDB Error:", error);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    setIsProductModalOpen(!!selectedProduct);
  }, [selectedProduct, setIsProductModalOpen]);

  // Only use DB products (removing static products as requested)
  const allProducts = dbProducts.filter(p => p.name && p.price && p.image && p.name.trim() !== "");

  const filteredProducts = allProducts.filter(p => {
    const matchesCategory = activeIndex === 0 || p.category.toLowerCase() === categories[activeIndex].toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="py-32 bg-white relative overflow-hidden">
      {/* Dynamic Background Effects */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] opacity-40 pointer-events-none"
      />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#0056b3 0.8px, transparent 0.8px)', backgroundSize: '50px 50px' }}></div>

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-6 py-2.5 bg-primary/10 rounded-full text-primary font-black tracking-[0.3em] uppercase text-[10px] mb-8 ring-1 ring-primary/20 shadow-xl"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            {language === 'EN' ? 'Artisanal Collection' : 'अस्सल संग्रह'}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl lg:text-7xl font-display font-black text-slate-900 mb-8 tracking-tight leading-[1.1]"
          >
            {language === 'EN' ? 'The Pure' : 'निवडक'} <span className="text-primary">{language === 'EN' ? 'Selection' : 'उत्पादने'}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-lg md:text-xl leading-relaxed font-medium"
          >
            {language === 'EN'
              ? 'Discover the liquid gold from our farms, processed with extreme care to preserve nutrients and authentic flavor.'
              : 'आमच्या शेतातील अस्सल चव आणि पोषक तत्वे जपणारी उत्पादने शोधा.'}
          </motion.p>
        </div>

        {/* Dynamic Category Liquid Tabs & Search */}
        <div className="flex flex-col items-center gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-2 bg-slate-50 p-2 rounded-[2.5rem] border border-slate-100 shadow-inner max-w-5xl"
          >
            {categories.map((cat, index) => (
              <button
                key={cat}
                onClick={() => setActiveIndex(index)}
                className={`relative px-8 py-3.5 rounded-[1.8rem] text-xs font-black tracking-widest uppercase transition-all duration-500 ${activeIndex === index ? 'text-white' : 'text-slate-400 hover:text-slate-600'
                  }`}
              >
                {activeIndex === index && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-primary rounded-[1.8rem] shadow-2xl shadow-primary/30"
                    transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </motion.div>

          {/* Search Input Field */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="w-full max-w-xl relative group"
          >
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
              <Search size={20} />
            </div>
            <input
              id="product-search"
              type="text"
              placeholder={language === 'EN' ? "Search for fresh milk, ghee, sweets..." : "दूध, तूप, मिठाई इ. शोधा..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] text-slate-900 font-bold placeholder:text-slate-400 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all shadow-premium"
            />
          </motion.div>
        </div>

        {/* Dynamic Product Grid with Layout Transitions */}
        <motion.div
          layout
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.05
              }
            }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  language={language}
                  onQuickView={setSelectedProduct}
                  index={index}
                />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-20 text-center"
              >
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                  <Search size={40} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">
                  {language === 'EN' ? 'No products found' : 'कोणतीही उत्पादने आढळली नाहीत'}
                </h3>
                <p className="text-slate-500 font-medium">
                  {language === 'EN' 
                    ? "Try adjusting your search or category filter" 
                    : "तुमचा शोध किंवा श्रेणी फिल्टर बदलून पहा"}
                </p>
                <button
                  onClick={() => { setSearchTerm(''); setActiveIndex(0); }}
                  className="mt-8 px-8 py-3 bg-primary text-white rounded-full font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-lg shadow-primary/20"
                >
                  {language === 'EN' ? 'Clear All Filters' : 'सर्व फिल्टर काढा'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Quick View Modal with LayoutId */}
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

export default Products;
