import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Award, Truck, Droplets, BadgeCheck, Users, Calendar } from 'lucide-react';
import { CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';

const iconMap = {
  award: Award,
  truck: Truck,
  droplets: Droplets,
  'badge-check': BadgeCheck,
  users: Users,
  calendar: Calendar
};

const EASE = [0.23, 1, 0.32, 1];

const FloatingCircles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-primary/5 blur-3xl"
          initial={{ 
            width: Math.random() * 300 + 200,
            height: Math.random() * 300 + 200,
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            opacity: 0.3
          }}
          animate={{
            x: [
              Math.random() * 100 + "%",
              Math.random() * 100 + "%",
              Math.random() * 100 + "%"
            ],
            y: [
              Math.random() * 100 + "%",
              Math.random() * 100 + "%",
              Math.random() * 100 + "%"
            ],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 20 + i * 5,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
};

const FeatureCard = ({ feature, index, language }) => {
  const Icon = iconMap[feature.icon] || Award;
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);
  
  const badgeX = useTransform(mouseXSpring, [-0.5, 0.5], ["-15px", "15px"]);
  const badgeY = useTransform(mouseYSpring, [-0.5, 0.5], ["-15px", "15px"]);

  const handleMouseMove = (e) => {
    if (isMobile) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1, 
        ease: EASE 
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative group perspective-2000 h-full"
    >
      {/* Dynamic Background Glow */}
      <motion.div
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.1 : 0.9,
        }}
        className="absolute inset-0 bg-primary/15 rounded-[2.5rem] blur-[60px] pointer-events-none transition-all duration-700"
      />

      {/* Main Card */}
      <motion.div
        style={{
          rotateX: isMobile ? 0 : rotateX,
          rotateY: isMobile ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={isMobile ? {} : { y: -12 }}
        className="relative h-full p-8 md:p-10 bg-white/80 backdrop-blur-xl border border-white/50 rounded-[2.5rem] shadow-premium hover:shadow-2xl transition-shadow duration-500 overflow-hidden"
      >
        {/* Subtle Gradient Light Move */}
        <motion.div 
          animate={{
            x: isHovered ? ["-100%", "100%"] : "-100%",
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none"
        />

        <div className="relative z-10 flex flex-col items-center text-center h-full">
          {/* Image/Icon Container */}
          <div className="relative mb-8 flex justify-center items-center w-full min-h-[180px]">
            {/* Background Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-44 h-44 border border-dashed border-primary/20 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute w-56 h-56 border border-dotted border-primary/10 rounded-full"
            />

            {/* Float Logic Container */}
            <motion.div
              style={{
                x: isMobile ? 0 : badgeX,
                y: isMobile ? 0 : badgeY,
                translateZ: 50,
              }}
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4 + index * 0.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative"
            >
              {/* Image Badge */}
              <div className="relative w-36 h-36 md:w-40 md:h-40 bg-white rounded-full p-3 shadow-2xl flex items-center justify-center z-10 group-hover:scale-105 transition-transform duration-500">
                {/* Glow behind image */}
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.1, 0.3, 0.1]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"
                />
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-contain relative z-10"
                />
              </div>

              {/* Small Overlay Icon */}
              <motion.div
                style={{ translateZ: 80 }}
                animate={{
                  rotate: isHovered ? [0, 5, -5, 0] : 0,
                  scale: isHovered ? 1.1 : 1
                }}
                transition={{ duration: 0.6, ease: EASE }}
                className="absolute -bottom-2 -right-2 w-12 h-12 md:w-14 md:h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-xl shadow-primary/30 z-20"
              >
                <Icon size={24} className={isHovered ? "animate-pulse" : ""} />
              </motion.div>
            </motion.div>
          </div>

          {/* Text Content */}
          <div className="mt-auto">
            <motion.span 
              animate={{ opacity: isHovered ? 1 : 0.4 }}
              className="block text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-3 transition-opacity"
            >
              {language === 'EN' ? `Premium Value 0${index + 1}` : `प्रीमियम मूल्य ०${index + 1}`}
            </motion.span>
            
            <h3 className="text-2xl font-display font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors duration-300">
              {feature.title}
            </h3>
            
            <p className="text-slate-500 leading-relaxed font-medium text-sm md:text-base">
              {feature.description}
            </p>
          </div>
        </div>

        {/* Bottom Corner Decoration */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700" />
      </motion.div>
    </motion.div>
  );
};

const WhyChooseUs = () => {
  const { language } = useLanguage();
  const features = CONTENT[language].about.features;

  return (
    <section id="about" className="py-24 md:py-32 bg-[#F8FAFC] relative overflow-hidden">
      {/* Decorative Background */}
      <FloatingCircles />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, #0056b3 1px, transparent 0)`,
          backgroundSize: '40px 40px' 
        }} 
      />

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary font-bold tracking-widest uppercase text-xs">
              {language === 'EN' ? 'Why Swabhimani' : 'का स्वाभिमानी?'}
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, ease: EASE }}
            className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6 tracking-tight"
          >
            {language === 'EN' ? 'Committed to' : 'आमची'} <br className="hidden md:block" />
            <span className="text-primary relative inline-block">
              {language === 'EN' ? 'Purity & Quality' : 'शुद्धता आणि गुणवत्ता'}
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 1, delay: 0.5, ease: EASE }}
                className="absolute -bottom-2 left-0 h-1.5 bg-primary/10 rounded-full"
              />
            </span>
          </motion.h2>
        </div>

        {/* Infinite Horizontal Scroll Wrapper */}
        <div className="relative -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden group pause-on-hover">
          {/* Faded edges for better premium feel */}
          <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-[#F8FAFC] to-transparent z-20 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-[#F8FAFC] to-transparent z-20 pointer-events-none"></div>

          <div className="flex gap-8 md:gap-10 py-10 px-4 sm:px-6 lg:px-8 animate-marquee">
            {/* Duplicate features for seamless loop */}
            {[...features, ...features].map((feature, i) => (
              <div key={i} className="w-[300px] md:w-[400px] flex-shrink-0 h-full">
                <FeatureCard 
                  feature={feature} 
                  index={i % features.length} 
                  language={language} 
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

