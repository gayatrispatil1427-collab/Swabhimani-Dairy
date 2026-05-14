import { Link, useLocation } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Languages, Sparkles, Search, ShoppingCart } from 'lucide-react';
import { NAV_LINKS, CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';

const logo = '/images/Logo.png';

const Navbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage } = useLanguage();
  const { cartCount, setIsCartOpen, isProductModalOpen, isCartOpen, isMobileMenuOpen, setIsMobileMenuOpen } = useCart();
  const t = CONTENT[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body scroll lock when mobile menu is open
  // Robust scroll lock for mobile & desktop
  useEffect(() => {
    const shouldLock = isMobileMenuOpen || isCartOpen || isProductModalOpen;
    
    if (shouldLock) {
      const scrollY = window.scrollY;
      document.body.style.top = `-${scrollY}px`;
      document.body.classList.add('no-scroll');
      document.documentElement.classList.add('no-scroll');
    } else {
      const scrollY = document.body.style.top;
      document.body.classList.remove('no-scroll');
      document.documentElement.classList.remove('no-scroll');
      document.body.style.top = '';
      
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY) * -1);
      }
    }
    
    return () => {
      document.body.classList.remove('no-scroll');
      document.documentElement.classList.remove('no-scroll');
      document.body.style.top = '';
    };
  }, [isMobileMenuOpen, isCartOpen, isProductModalOpen]);

  const handleNavClick = (href) => {
    setIsMobileMenuOpen(false);

    // Manual scroll for hash links on same page
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (location.pathname === '/') {
        const element = document.getElementById(id);
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      }
    } else if (href === '/') {
      if (location.pathname === '/' && !location.hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 bg-white border-b border-slate-100 ${isScrolled ? 'py-1 shadow-lg' : 'py-3 shadow-sm'
        } ${isProductModalOpen ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'}`}>

        <div className="max-w-[1500px] mx-auto px-4 xl:px-8 flex items-center justify-between gap-2">

          {/* Left: Logo Section */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3"
            >
              <div className="relative">
                <img
                  src={logo}
                  alt="Swabhimani Dairy"
                  style={{ clipPath: 'inset(0 0 14% 0)' }}
                  className="h-10 md:h-14 w-auto object-contain contrast-[1.1]"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg xl:text-xl font-black text-slate-900 tracking-tighter leading-none font-display">
                  {t.companyName}<span className="text-primary italic">.</span>
                </span>
                <span className="text-[9px] font-bold text-primary tracking-[0.2em] uppercase opacity-70">
                  {t.pureAndFresh}
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Navigation Links - Compact for horizontal fit */}
          <nav className="hidden xl:flex items-center justify-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = location.hash === link.href.replace('/', '') || (location.pathname === link.href && !location.hash);
              const textEN = CONTENT.EN.nav[link.nameKey];
              const textMR = CONTENT.MR.nav[link.nameKey];

              return (
                <div key={link.nameKey} className="relative flex-shrink-0">
                  <Link
                    to={link.href}
                    className={`px-3 py-2 text-[11px] 2xl:text-[12px] font-black uppercase tracking-wider transition-all duration-300 flex flex-col items-center justify-center rounded-lg relative group whitespace-nowrap ${isActive ? 'text-primary' : 'text-slate-900 hover:text-primary hover:bg-slate-50'
                      }`}
                  >
                    <span className="invisible h-0 block overflow-hidden select-none px-1">
                      {textEN.length > textMR.length ? textEN : textMR}
                    </span>
                    <span>{t[link.nameKey]}</span>
                    {isActive && (
                      <motion.div layoutId="nav-underline" className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary rounded-full" />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right: Actions Area */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4 flex-shrink-0">
            <div className="flex items-center bg-slate-100/50 p-1 rounded-lg border border-slate-200 shadow-inner">
              <button
                onClick={() => setLanguage('EN')}
                className={`px-3 py-1 text-[9px] font-black rounded-md transition-all ${language === 'EN' ? 'bg-primary text-white shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('MR')}
                className={`px-3 py-1 text-[9px] font-black rounded-md transition-all ${language === 'MR' ? 'bg-secondary text-white shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                MR
              </button>
            </div>

            <div className="flex items-center gap-1 px-2 border-x border-slate-100">
              <button
                onClick={() => {
                  const searchInput = document.getElementById('product-search');
                  if (searchInput) {
                    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    setTimeout(() => searchInput.focus(), 500);
                  }
                }}
                className="p-2 text-slate-500 hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
              >
                <Search size={18} />
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-slate-500 hover:text-secondary hover:bg-secondary/5 rounded-lg transition-all"
              >
                <ShoppingCart size={18} />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-secondary text-white text-[9px] font-black flex items-center justify-center rounded-full ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            <Link to="/#enquiry">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-primary text-white px-4 xl:px-6 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-2 group relative overflow-hidden whitespace-nowrap min-w-[140px] justify-center shadow-md shadow-primary/10"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <Sparkles size={14} className="flex-shrink-0" />
                <span className="relative z-10">{t.enquireNow}</span>
              </motion.button>
            </Link>
          </div>

          {/* Mobile: Menu Trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => {
                const searchInput = document.getElementById('product-search');
                if (searchInput) {
                  searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  setTimeout(() => searchInput.focus(), 500);
                }
              }}
              className="p-2 text-slate-500 hover:text-primary transition-colors"
            >
              <Search size={22} />
            </button>
            <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-slate-500 hover:text-secondary transition-colors">
              <ShoppingCart size={22} />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-white text-[10px] font-bold flex items-center justify-center rounded-full">{cartCount}</span>}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-primary border border-slate-100 relative z-[160]"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel - Moved OUTSIDE the header for independent stacking */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[200] lg:hidden touch-none"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full bg-white z-[210] p-8 lg:hidden flex flex-col shadow-2xl overflow-y-auto overflow-x-hidden overscroll-contain"
              style={{ backgroundColor: 'white', opacity: 1 }}
            >
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-3">
                  <img src={logo} alt="Logo" className="h-8 w-auto" />
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-slate-900 tracking-tighter leading-none">
                      {t.companyName}<span className="text-primary italic">.</span>
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <nav className="flex flex-col gap-8 flex-1 justify-center">
                {NAV_LINKS.map((link) => {
                  const isActive = location.hash === link.href.replace('/', '') || (location.pathname === link.href && !location.hash);
                  return (
                    <Link
                      key={link.nameKey}
                      to={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className={`text-lg font-black uppercase tracking-[0.2em] transition-all text-center group relative py-2 ${isActive ? 'text-primary' : 'text-slate-900'
                        }`}
                    >
                      {t[link.nameKey]}
                      {isActive && (
                        <motion.div
                          layoutId="active-dot"
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto pt-10 border-t border-slate-50 space-y-6">
                <div className="flex justify-center gap-4 bg-slate-50/50 p-1.5 rounded-2xl border border-slate-100">
                  <button
                    onClick={() => setLanguage('EN')}
                    className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase transition-all ${language === 'EN' ? 'bg-white text-primary shadow-sm ring-1 ring-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLanguage('MR')}
                    className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase transition-all ${language === 'MR' ? 'bg-white text-secondary shadow-sm ring-1 ring-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    मराठी
                  </button>
                </div>
                <Link
                  to="/#enquiry"
                  onClick={() => handleNavClick('/#enquiry')}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-black uppercase text-[11px] tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-primary/20"
                >
                  <Sparkles size={16} />
                  {t.enquireNow}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
