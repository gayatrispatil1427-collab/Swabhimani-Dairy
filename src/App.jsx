import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartSidebar from './components/layout/CartSidebar';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import ManageProducts from './admin/ManageProducts';
import ManageStats from './admin/ManageStats';
import ManageEnquiries from './admin/ManageEnquiries';
import ManageCategories from './admin/ManageCategories';
import ManageOrders from './admin/ManageOrders';
import ManageNotifications from './admin/ManageNotifications';
import Analytics from './admin/Analytics';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { CartProvider, useCart } from './context/CartContext';
import { CONTENT } from './data/content';
import Loader from './components/ui/Loader';
import ScrollToTop from './components/ui/ScrollToTop';

import { ShoppingCart, Check } from 'lucide-react';

const AppContent = () => {
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');
  const { showToast, lastAddedItem, isMobileMenuOpen } = useCart();
  const { language } = useLanguage();
  const t = CONTENT[language].nav;

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full">
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      <CartSidebar />

      {/* Global Success Toast */}
      <AnimatePresence>
        {showToast && lastAddedItem && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-6 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 z-[500] flex items-center gap-4 bg-slate-900/95 backdrop-blur-md text-white px-5 py-4 rounded-2xl shadow-2xl border border-white/10 md:min-w-[400px]"
          >
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/20">
              <ShoppingCart size={22} />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-0.5">{t.addedToCart}</p>
              <p className="font-bold text-sm text-white truncate">{lastAddedItem.name}</p>
            </div>
            <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 shrink-0 border border-green-500/30">
              <Check size={18} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <>
          {!isAdminPath && <Navbar />}
          <div className={isMobileMenuOpen ? 'hidden lg:block' : 'block'}>
            <main>
              <Routes>
                {/* User Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutUs />} />
   
                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="analytics" element={<Analytics />} />
                  <Route path="products" element={<ManageProducts />} />
                  <Route path="stats" element={<ManageStats />} />
                  <Route path="enquiries" element={<ManageEnquiries />} />
                  <Route path="notifications" element={<ManageNotifications />} />
                  <Route path="categories" element={<ManageCategories />} />
                  <Route path="orders" element={<ManageOrders />} />
                  <Route path="settings" element={<div className="p-8 font-bold">Admin Settings Coming Soon...</div>} />
                </Route>
              </Routes>
            </main>
            {!isAdminPath && <Footer />}
          </div>
        </>
      )}
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <AppContent />
        </Router>
      </CartProvider>
    </LanguageProvider>
  );
}

export default App;
