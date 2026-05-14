import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Shield } from 'lucide-react';
import { CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';

const rajudada = '/images/rajudada.jpeg';

const AboutSection = () => {
  const { language } = useLanguage();
  const about = CONTENT[language].about;

  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      
      {/* Background Logo Watermark */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <img src="/images/logo_final.png" alt="" className="w-[800px] h-auto rotate-12 grayscale" />
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center justify-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-sm md:max-w-md">
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-[12px] border-white group">
                <img 
                  src={rajudada} 
                  alt="Mr. Raju Shetty" 
                  className="w-full h-auto transition-transform duration-1000 group-hover:scale-110" 
                />
                {/* Professional Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                
                {/* Founder Name Tag */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl border border-white/20 p-5 rounded-2xl z-20"
                >
                  <p className="text-white/70 font-bold text-[9px] uppercase tracking-[0.3em] mb-1">
                    {language === 'EN' ? 'Founder & Chairman' : 'संस्थापक आणि अध्यक्ष'}
                  </p>
                  <h3 className="text-xl md:text-2xl font-display font-bold text-white leading-none">
                    {about.founder}
                  </h3>
                </motion.div>
              </div>
              
              {/* Experience Badge */}
              <motion.div 
                initial={{ scale: 0, rotate: 15 }}
                whileInView={{ scale: 1, rotate: -5 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, type: 'spring', stiffness: 100 }}
                className="absolute -top-6 -right-6 w-28 h-28 md:w-32 md:h-32 bg-white rounded-full shadow-2xl flex flex-col items-center justify-center p-4 border-4 border-primary z-30"
              >
                <div className="text-center">
                  <span className="block text-3xl md:text-4xl font-bold text-primary leading-none">15+</span>
                  <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1">Years Of</span>
                  <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest">Excellence</span>
                </div>
              </motion.div>

              {/* Decorative background shape */}
              <div className="absolute -bottom-6 -left-6 w-full h-full bg-primary/5 rounded-[2.5rem] -z-0"></div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 md:space-y-8"
          >
            <div>
              <motion.span 
                className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary font-bold tracking-wider text-xs uppercase mb-6"
              >
                {language === 'EN' ? 'About Our Founder' : 'आमच्या संस्थापकाबद्दल'}
              </motion.span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
                {about.title}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed italic border-l-4 border-primary pl-6 mb-8">
                {language === 'EN' 
                  ? `"Bringing the goodness of farm-fresh milk to your doorstep since 2008."`
                  : `"२००८ पासून तुमच्या घरापर्यंत शेतातील ताज्या दुधाची गुणवत्ता पोहोचवत आहोत."`}
              </p>
              <p className="text-slate-500 leading-relaxed text-base md:text-lg mb-8">
                {about.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{language === 'EN' ? 'Certified Quality' : 'प्रमाणित गुणवत्ता'}</h4>
                  <p className="text-sm text-slate-500">{language === 'EN' ? '100% Pure & Fresh' : '१००% शुद्ध आणि ताजे'}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary shrink-0">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{language === 'EN' ? 'Farmer Growth' : 'शेतकरी प्रगती'}</h4>
                  <p className="text-sm text-slate-500">{language === 'EN' ? '10,000+ Partners' : '१०,०००+ भागीदार'}</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/about">
                <button className="btn-primary flex items-center gap-3 group">
                  <span>{language === 'EN' ? 'Read Full Story' : 'पूर्ण कथा वाचा'}</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
