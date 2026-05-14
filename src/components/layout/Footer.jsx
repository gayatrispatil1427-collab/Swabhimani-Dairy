import { Link } from 'react-router-dom';
import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin, ArrowUp, Send, CheckCircle2, Sparkles, Sprout, ArrowRight } from 'lucide-react';
import { NAV_LINKS, CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';
const logo = '/images/Logo.png';

const Footer = () => {
  const { language } = useLanguage();
  const t = CONTENT[language].nav;
  const contact = CONTENT[language].contact;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="relative pt-32 pb-12 overflow-hidden bg-gradient-to-br from-[#FFFDF7] via-[#FBFCF9] to-[#F6F9F4]">
      {/* Subtle Moving Gradient Animation Background */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] -mr-64 -mt-64"
      />
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -ml-64 -mb-64"
      />

      {/* Subtle Farm/Dairy Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none"
        style={{ backgroundImage: 'radial-gradient(#2D5A27 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>

      {/* Decorative Wave Top Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none transform rotate-180 translate-y-[-1px]">
        <svg className="relative block w-full h-12 fill-white shadow-sm" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="container relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">

          {/* Brand Identity Section */}
          <motion.div variants={itemVariants} className="lg:col-span-4 space-y-8">
            <div className="relative group inline-block">
              <div className="flex items-center relative">
                <div className="flex items-center justify-center overflow-hidden h-24 md:h-32">
                  <img src={logo} alt="Swabhimani Dairy" className="h-44 md:h-56 w-auto object-cover object-top contrast-[1.2] brightness-[0.85]" />
                </div>
              </div>
            </div>

            <p className="text-slate-500 leading-relaxed text-lg max-w-md font-medium">
              {language === 'EN'
                ? "Experience the pure essence of nature with Swabhimani. We've been delivering farm-fresh excellence to your table since 2008."
                : "स्वाभिमानी सोबत निसर्गाच्या शुद्धतेचा अनुभव घ्या. आम्ही २००८ पासून तुमच्या टेबलावर शेतातील ताजेपणा आणि गुणवत्ता पोहोचवत आहोत."}
            </p>

            {/* Annual Report & Social Icons Row */}
            <div className="flex flex-col gap-6 pt-4">
              {/* Annual Report Pill Link */}
              <motion.a
                href="/annual-report-2025.pdf"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary/10 text-primary hover:bg-primary/20 px-6 py-3 rounded-2xl transition-all flex items-center justify-between font-bold border border-primary/20 shadow-sm w-fit group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(0,86,179,0.5)]"></div>
                  <span className="text-xs uppercase tracking-wider">{t.annualReport}</span>
                </div>
                <ArrowRight size={16} className="ml-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </motion.a>

              {/* Social Icons Group */}
              <div className="flex items-center gap-4">
                {[
                  { Icon: Instagram, href: "#", color: "hover:text-pink-500 hover:bg-pink-50 hover:shadow-pink-100" },
                  { Icon: Facebook, href: "#", color: "hover:text-blue-600 hover:bg-blue-50 hover:shadow-blue-100" },
                  { Icon: Twitter, href: "#", color: "hover:text-sky-500 hover:bg-sky-50 hover:shadow-sky-100" }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 bg-white shadow-premium border border-slate-100 text-slate-400 ${social.color} hover:shadow-xl`}
                  >
                    <social.Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Navigation Section */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h4 className="text-[#1A2E35] font-display font-bold text-xl mb-8 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span>
              {language === 'EN' ? 'Navigation' : 'नेव्हिगेशन'}
            </h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.nameKey}>
                  {link.href.startsWith('/#') ? (
                    <a href={link.href} className="text-slate-500 hover:text-primary transition-all duration-300 flex items-center gap-3 group font-semibold text-sm">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-0 group-hover:opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-slate-200 group-hover:bg-primary transition-colors"></span>
                      </span>
                      <span className="relative">
                        {t[link.nameKey]}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>
                      </span>
                    </a>
                  ) : (
                    <Link to={link.href} className="text-slate-500 hover:text-primary transition-all duration-300 flex items-center gap-3 group font-semibold text-sm">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-0 group-hover:opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-slate-200 group-hover:bg-primary transition-colors"></span>
                      </span>
                      <span className="relative">
                        {t[link.nameKey]}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Details Section */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <h4 className="text-[#1A2E35] font-display font-bold text-xl mb-8 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-secondary rounded-full"></span>
              {language === 'EN' ? 'Get in Touch' : 'संपर्क साधा'}
            </h4>
            <div className="grid gap-6">
              {[
                { icon: MapPin, text: contact.address, label: "Address", color: "bg-blue-50 text-blue-500" },
                { icon: Phone, text: contact.phone, label: "Call Us", color: "bg-green-50 text-green-500" },
                { icon: Mail, text: contact.email, label: "Email", color: "bg-amber-50 text-amber-500" }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 group cursor-pointer">
                  <div className={`w-12 h-12 rounded-[1.25rem] flex items-center justify-center ${item.color} border border-white group-hover:scale-110 transition-all duration-300 shadow-sm shadow-slate-100`}>
                    <item.icon size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</p>
                    <p className="text-sm text-slate-500 font-bold group-hover:text-slate-900 transition-colors leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Premium Newsletter Section */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <div className="bg-white/40 backdrop-blur-xl p-8 rounded-[3rem] border border-white/60 shadow-glass relative overflow-hidden group/card ring-1 ring-slate-100">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover/card:bg-primary/20 transition-colors duration-700"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <Sparkles size={20} className="animate-pulse" />
                  </div>
                  <h4 className="text-[#1A2E35] font-display font-bold text-xl leading-tight">
                    {language === 'EN' ? 'Fresh Dairy Updates' : 'ताजी अपडेट्स'}
                  </h4>
                </div>

                <p className="text-sm text-slate-500 mb-8 font-medium leading-relaxed">
                  {language === 'EN'
                    ? "Join our farm family for fresh news and exclusive seasonal offers."
                    : "ताज्या बातम्या आणि खास ऑफरसाठी आमच्या फार्म फॅमिलीमध्ये सामील व्हा."}
                </p>

                <div className="space-y-4">
                  <div className="relative group/input">
                    <input
                      type="email"
                      placeholder={language === 'EN' ? 'Your Email Address' : 'तुमचा ईमेल पत्ता'}
                      className="w-full bg-white/80 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 text-slate-900 text-sm transition-all duration-300 shadow-sm"
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute right-2 top-2 bottom-2 w-12 bg-primary rounded-xl text-white shadow-lg shadow-primary/20 flex items-center justify-center hover:bg-primary-dark transition-colors"
                    >
                      <Send size={18} />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar Design */}
        <div className="pt-10 border-t border-slate-200/50 relative">
          <div className="flex flex-col items-center justify-center gap-10 text-center">

            {/* Copyright & Keywords */}
            <div className="flex flex-col items-center gap-3">
              <p className="text-sm text-slate-400 font-semibold">
                &copy; {new Date().getFullYear()} <span className="text-[#1A2E35] font-extrabold">Swabhimani Agro Products</span>.
                <span className="md:ml-1 opacity-70 block md:inline">Crafting Purity Since 2008.</span>
              </p>
              <div className="flex items-center justify-center gap-4 mt-1">
                <p className="text-[10px] text-primary/60 font-black uppercase tracking-[0.4em]">Pure</p>
                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                <p className="text-[10px] text-secondary/60 font-black uppercase tracking-[0.4em]">Fresh</p>
                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                <p className="text-[10px] text-primary/60 font-black uppercase tracking-[0.4em]">Authentic</p>
              </div>
            </div>

            {/* Legal Links */}
            <div className="flex justify-center gap-8 text-[11px] font-black uppercase tracking-[0.2em]">
              <a href="#" className="text-slate-400 hover:text-primary transition-all relative group py-1">
                {language === 'EN' ? 'Privacy Policy' : 'गोपनीयता'}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary/30 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-all relative group py-1">
                {language === 'EN' ? 'Terms of Use' : 'अटी आणि नियम'}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary/30 group-hover:w-full transition-all duration-300"></span>
              </a>
              <Link to="/admin/login" className="text-slate-400 hover:text-primary transition-all relative group py-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-slate-200 rounded-full group-hover:bg-primary transition-colors"></span>
                {language === 'EN' ? 'Admin Login' : 'अ‍ॅडमीन लॉगिन'}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary/30 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>
          </div>

          {/* Scroll Top Button */}
          <div className="absolute -top-16 right-0 md:right-4 z-20">
            <motion.button
              whileHover={{ y: -8, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="w-14 h-14 bg-white rounded-[1.5rem] flex items-center justify-center text-primary shadow-2xl shadow-primary/10 border border-white hover:shadow-primary/30 transition-all duration-500 ring-4 ring-primary/5"
            >
              <ArrowUp size={24} strokeWidth={3} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
