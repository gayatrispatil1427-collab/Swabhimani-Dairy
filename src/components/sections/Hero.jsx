import { Link } from 'react-router-dom';
import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules';
import { ArrowRight, Sparkles } from 'lucide-react';
import { HERO_SLIDES, CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Hero = () => {
  const { language } = useLanguage();
  const slides = CONTENT[language].hero;
  const t = CONTENT[language].nav;

  return (
    <section id="home" className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden">
      <Swiper
        spaceBetween={0}
        effect={'fade'}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        className="h-full w-full !touch-pan-y"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            {({ isActive }) => (
              <div className="relative h-full w-full">
                {/* Background Image with Optimized Clarity Overlay */}
                <motion.div
                  initial={{ scale: 1.1 }}
                  animate={isActive ? { scale: 1 } : { scale: 1.1 }}
                  transition={{ duration: 10, ease: "linear" }}
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${HERO_SLIDES[index].image})`,
                    filter: 'brightness(1.05) contrast(1.05)'
                  }}
                >
                  {/* Localized Dark Gradient - Darker behind text, Clearer on image */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
                  {/* Subtle vignette for depth */}
                  <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/30"></div>
                </motion.div>

                {/* Content */}
                <div className="container relative h-full flex items-center pt-20 lg:pt-32">
                  <div className="max-w-3xl">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="space-y-8"
                    >
                      <motion.div
                        className="inline-flex items-center gap-3 px-4 py-2 bg-primary/20 backdrop-blur-xl border border-primary/30 rounded-full text-white font-bold tracking-widest text-[10px] uppercase shadow-2xl w-fit"
                      >
                        <Sparkles size={12} className="text-primary animate-pulse" />
                        {t.companyName}
                      </motion.div>

                      <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-black leading-[1.1] text-white drop-shadow-2xl">
                        {slide.title.split(' ').map((word, i) => (
                          <span key={i} className={i === 1 ? 'text-primary' : ''}>
                            {word}{' '}
                          </span>
                        ))}
                      </h1>

                      <p className="text-lg md:text-2xl text-white/80 leading-relaxed max-w-xl font-medium drop-shadow-lg">
                        {slide.subtitle}
                      </p>

                      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 pt-6">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {
                            const element = document.getElementById('products');
                            if (element) {
                              element.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                          className="btn-primary !py-4 !px-10 flex items-center justify-center gap-3 group shadow-2xl shadow-primary/30 w-full sm:w-auto"
                        >
                          <span className="font-black tracking-widest uppercase text-xs">{slide.cta}</span>
                          <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                        </motion.button>

                        <Link to="/about" className="w-full sm:w-auto">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full px-10 py-4 rounded-full border border-white/30 text-white font-black tracking-widest uppercase text-xs hover:bg-white/10 transition-all backdrop-blur-md shadow-2xl"
                          >
                            {language === 'EN' ? 'Our Story' : 'आमची कथा'}
                          </motion.button>
                        </Link>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Decorative Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-900 to-transparent z-10 pointer-events-none opacity-50"></div>
    </section>
  );
};

export default Hero;
