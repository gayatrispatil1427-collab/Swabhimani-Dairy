import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Leaf, Target, ShieldCheck } from 'lucide-react';
import { CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';

const iconMap = {
  Target: Target,
  ShieldCheck: ShieldCheck,
  Heart: Heart,
  Leaf: Leaf
};

const Goals = () => {
  const { language } = useLanguage();
  const goalsContent = CONTENT[language].goals;

  const colors = ["bg-blue-500", "bg-green-500", "bg-red-500", "bg-emerald-500"];
  const icons = [Target, ShieldCheck, Heart, Leaf];

  return (
    <section id="goals" className="py-24 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6"
          >
            {goalsContent.title}
          </motion.h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-8"></div>
          <p className="text-slate-600 text-lg">
            {goalsContent.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {goalsContent.items.map((goal, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-premium transition-all duration-500 group"
              >
                <div className={`w-16 h-16 ${colors[i]} rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg transform -rotate-6 group-hover:rotate-0 transition-transform duration-500`}>
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">{goal.title}</h3>
                <p className="text-slate-500 leading-relaxed">
                  {goal.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Goals;
