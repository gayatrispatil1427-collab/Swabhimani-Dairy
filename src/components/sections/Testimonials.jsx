import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';

const Testimonials = () => {
  const { language } = useLanguage();
  const testimonials = CONTENT[language].testimonials;

  return (
    <section id="testimonials" className="py-32 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#0056b3 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
      
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-primary font-bold tracking-widest uppercase text-xs mb-4 inline-block px-4 py-2 bg-primary/10 rounded-full"
          >
            {language === 'EN' ? 'Wall of Love' : 'ग्राहकांचे प्रेम'}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6"
          >
            {language === 'EN' ? 'What Our' : 'आमचे' } <span className="text-primary">{language === 'EN' ? 'Customers' : 'ग्राहक'}</span> {language === 'EN' ? 'Say' : 'काय म्हणतात'}
          </motion.h2>
        </div>

        {/* Auto-scroll slider simulation with Framer Motion */}
        <div className="flex overflow-hidden group">
          <motion.div 
            className="flex gap-8 py-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear"
              }
            }}
          >
            {/* Duplicate for infinite effect */}
            {[...testimonials, ...testimonials].map((item, i) => (
              <div 
                key={i}
                className="w-[400px] flex-shrink-0 p-10 bg-slate-50 rounded-[3rem] border border-slate-100 hover:bg-white group/card transition-all duration-500 hover:shadow-premium"
              >
                <div className="flex justify-between items-start mb-8">
                    <div>
                      <h4 className="text-slate-900 font-bold text-lg">{item.name}</h4>
                      <div className="flex text-amber-400 gap-0.5">
                        {[...Array(item.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                      </div>
                    </div>
                  <Quote size={40} className="text-primary opacity-20" />
                </div>
                
                <p className="text-slate-600 text-lg leading-relaxed italic">
                  "{item.review}"
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
