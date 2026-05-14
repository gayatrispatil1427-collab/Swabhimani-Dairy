import React, { useEffect } from 'react';
import { motion, useSpring, useTransform, useInView } from 'framer-motion';
import { Users, Package, UserCheck, Award } from 'lucide-react';
import { CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';

const Counter = ({ value }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  
  // Clean value (e.g., "5000+" -> 5000)
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
  
  const spring = useSpring(0, {
    mass: 1,
    stiffness: 40,
    damping: 20,
  });

  const displayValue = useTransform(spring, (current) => {
    const formatted = Math.floor(current).toLocaleString();
    return value.includes('+') ? `${formatted}+` : formatted;
  });

  useEffect(() => {
    if (isInView) {
      spring.set(numericValue);
    }
  }, [isInView, spring, numericValue]);

  return <motion.span ref={ref}>{displayValue}</motion.span>;
};

const iconMap = {
  users: Users,
  package: Package,
  'user-check': UserCheck,
  award: Award
};

const Stats = () => {
  const { language } = useLanguage();
  const stats = CONTENT[language].stats;

  return (
    <section id="stats" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0056b3 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="container relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => {
            const Icon = iconMap[stat.icon] || Award;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm border border-primary/5">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-2">
                  <Counter value={stat.value} />
                </h3>
                <p className="text-slate-500 font-bold tracking-wide uppercase text-xs md:text-sm">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
