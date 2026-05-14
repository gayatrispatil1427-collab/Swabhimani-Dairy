import React from 'react';
import { motion } from 'framer-motion';
import { CONTENT } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { Award, Users, Shield, Clock, BadgeCheck, Droplets, Truck, Calendar, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const rajudada = '/images/rajudada.jpeg';

const AboutUs = () => {
  const { language } = useLanguage();
  const about = CONTENT[language].about;
  const iconMap = {
    award: Award,
    truck: Truck,
    droplets: Droplets,
    'badge-check': BadgeCheck,
    users: Users,
    calendar: Calendar
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="pt-20 relative">
      {/* Back Button */}
      <div className="fixed top-32 left-4 sm:left-8 z-[100] lg:hidden">
        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white/90 backdrop-blur-xl border border-slate-100 rounded-2xl flex items-center justify-center text-primary shadow-premium group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          </motion.button>
        </Link>
      </div>

      <div className="absolute top-44 left-8 z-[100] hidden lg:block">
        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-xl border border-slate-100 rounded-full text-slate-600 font-bold shadow-premium hover:text-primary transition-all group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span>{language === 'EN' ? 'Back to Home' : 'मुख्यपृष्ठावर परत जा'}</span>
          </motion.button>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#0056b3 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center px-4">
            <motion.span
              {...fadeIn}
              className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary font-bold tracking-wider text-[10px] sm:text-xs uppercase mb-6"
            >
              {language === 'EN' ? 'OUR STORY' : 'आमची यशोगाथा'}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl sm:text-5xl md:text-7xl font-display font-black text-slate-900 mb-8 leading-tight"
            >
              {about.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-xl text-slate-600 leading-relaxed font-medium"
            >
              {about.description}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] sm:border-[12px] border-white group">
                <img src={rajudada} alt={about.founder} className="w-full h-auto transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 bg-white/10 backdrop-blur-xl border border-white/20 p-4 sm:p-6 rounded-2xl z-20"
                >
                  <p className="text-white/70 font-bold text-[8px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-1">
                    {language === 'EN' ? 'FOUNDER & CHAIRMAN' : 'संस्थापक आणि अध्यक्ष'}
                  </p>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-white leading-none">{about.founder}</h3>
                </motion.div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 sm:w-64 h-48 sm:h-64 bg-primary/10 rounded-full -z-0 blur-3xl"></div>
              <div className="absolute -top-10 -left-10 w-48 sm:w-64 h-48 sm:h-64 bg-secondary/10 rounded-full -z-0 blur-3xl"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 sm:space-y-8"
            >
              <div>
                <h2 className="text-2xl sm:text-4xl font-display font-black text-slate-900 mb-4 sm:mb-6">
                  {language === 'EN' ? 'Visionary Leadership' : 'दूरदर्शी नेतृत्व'}
                </h2>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed italic font-medium">
                  {language === 'EN'
                    ? `"Our mission is to bridge the gap between the hardworking farmers and the health-conscious consumers by providing pure, unadulterated dairy products."`
                    : `"कष्टकरी शेतकरी आणि आरोग्याबद्दल जागरूक ग्राहक यांच्यातील दरी कमी करणे, हे आमचे ध्येय आहे."`}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="p-4 sm:p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="text-2xl sm:text-4xl font-black text-primary mb-1 sm:mb-2">{about.since}</h4>
                  <p className="text-slate-500 font-bold text-[10px] sm:text-xs uppercase tracking-widest">
                    {language === 'EN' ? 'Year Founded' : 'स्थापना वर्ष'}
                  </p>
                </div>
                <div className="p-4 sm:p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="text-2xl sm:text-4xl font-black text-secondary mb-1 sm:mb-2">10k+</h4>
                  <p className="text-slate-500 font-bold text-[10px] sm:text-xs uppercase tracking-widest">
                    {language === 'EN' ? 'Partner Farmers' : 'भागीदार शेतकरी'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                  {language === 'EN'
                    ? "Under the guidance of Mr. Raju Shetty, Swabhimani Dairy has empowered thousands of local farmers by providing them with a fair platform and technical support, ensuring their growth alongside the brand."
                    : "श्री. राजू शेट्टी साहेबांच्या मार्गदर्शनाखाली, स्वाभिमानी डेअरीने हजारो स्थानिक शेतकऱ्यांना योग्य व्यासपीठ आणि तांत्रिक सहाय्य देऊन त्यांचे सक्षमीकरण केले आहे, ज्यामुळे ब्रँडसोबतच त्यांचीही प्रगती होत आहे."}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
        <div className="container relative z-10 px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mb-4 sm:mb-6">
              {language === 'EN' ? 'Our Core Values' : 'आमची मूळ मूल्ये'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              {language === 'EN'
                ? "Every drop of milk and every product we create is a testament to our commitment to these principles."
                : "दुधाचा प्रत्येक थेंब आणि आम्ही तयार केलेले प्रत्येक उत्पादन आमच्या या तत्त्वांशी असलेल्या बांधिलकीचे प्रमाण आहे."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {about.features.map((feature, index) => {
              const Icon = iconMap[feature.icon] || Award;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative perspective-2000"
                >
                  {/* Luminous Spotlight Effect */}
                  <div className="absolute inset-0 bg-primary/10 rounded-[3rem] opacity-0 group-hover:opacity-100 blur-[80px] transition-opacity duration-700 pointer-events-none"></div>

                  <motion.div
                    initial={{ y: 0 }}
                    whileHover={{
                      scale: 1.05,
                      y: -10,
                      transition: { type: "spring", stiffness: 300, damping: 25 }
                    }}
                    className="bg-white/90 backdrop-blur-xl p-8 rounded-[3rem] shadow-premium hover:shadow-2xl transition-all duration-500 border border-white group flex flex-col items-center text-center relative overflow-hidden"
                  >
                    {/* Inner Glow Pulse */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    {/* Floating Particles */}
                    <div className="absolute top-6 right-6 w-1.5 h-1.5 bg-primary/20 rounded-full animate-ping"></div>
                    <div className="absolute bottom-10 left-6 w-2 h-2 bg-secondary/10 rounded-full animate-bounce delay-1000"></div>
                    {/* Light Sweep Animation */}
                    <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-primary/5 to-transparent skew-x-[-20deg] pointer-events-none"></div>

                    <div className="flex flex-col items-center gap-2 mb-6 w-full relative z-10">
                      {feature.image ? (
                        <div className="relative py-4 mb-2">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-5 border border-dashed border-primary/20 rounded-full"
                          ></motion.div>
                          <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-8 border border-dotted border-primary/10 rounded-full"
                          ></motion.div>

                          <motion.div
                            animate={{
                              y: [0, -8, 0],
                              rotate: [0, 1, -1, 0]
                            }}
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className="relative w-32 h-32 rounded-full flex items-center justify-center p-3 bg-white shadow-xl z-10"
                          >
                            <img src={feature.image} alt={feature.title} className="w-full h-full object-contain" />
                          </motion.div>
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            whileInView={{ scale: 1, rotate: 0 }}
                            whileHover={{ scale: 1.2, rotate: 360 }}
                            className="absolute -bottom-1 -right-1 w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg z-20 transition-all duration-700"
                          >
                            <Icon size={24} />
                          </motion.div>
                        </div>
                      ) : (
                        <div className="relative mb-4">
                          <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          <div className="relative w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 group-hover:scale-110">
                            <Icon size={28} />
                          </div>
                        </div>
                      )}
                      <span className="text-[9px] font-black text-primary uppercase tracking-[0.4em] opacity-40 group-hover:opacity-100 transition-opacity">
                        {language === 'EN' ? `Premium Value 0${index + 1}` : `प्रीमियम मूल्य ०${index + 1}`}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-3 group-hover:text-primary transition-colors relative z-10">{feature.title}</h3>
                    <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-medium relative z-10">{feature.description}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="container relative z-10 px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
            {CONTENT[language].stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h4 className="text-3xl sm:text-5xl md:text-6xl font-black mb-2 leading-none">{stat.value}</h4>
                <p className="text-white/80 font-black uppercase tracking-widest text-[9px] sm:text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
