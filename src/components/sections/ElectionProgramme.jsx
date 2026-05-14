import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileText, Download, UserCheck } from 'lucide-react';
import { CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';

const ElectionProgramme = () => {
  const { language } = useLanguage();
  const content = CONTENT[language].election;

  return (
    <section id="election" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-[100px]"></div>
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 inline-block bg-primary/10 px-4 py-2 rounded-full">
                {content.tag}
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight text-slate-900">
                {content.title} <br />
                <span className="text-primary">{content.subtitle}</span>
              </h2>
            </div>
            
            <p className="text-slate-600 text-lg leading-relaxed">
              {content.description}
            </p>

            <div className="space-y-4">
              {content.documents.map((doc, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="p-5 rounded-2xl bg-white border border-slate-100 flex items-center justify-between group cursor-pointer hover:shadow-premium transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{doc.name}</h4>
                      <p className="text-xs text-slate-500">{doc.size} • {doc.type}</p>
                    </div>
                  </div>
                  <button className="p-3 rounded-full bg-slate-100 text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
                    <Download size={20} />
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Timeline side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative p-10 rounded-[3rem] bg-white border border-slate-100 shadow-premium"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-slate-900">
              <Calendar className="text-primary" />
              {content.importantDates}
            </h3>

            <div className="space-y-12 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
              {content.timeline.map((item, i) => (
                <div key={i} className="relative pl-10">
                  <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-4 border-white shadow-md z-10 ${
                    item.status === 'Completed' ? 'bg-secondary' : 
                    item.status === 'In Progress' ? 'bg-primary animate-pulse' : 'bg-slate-200'
                  }`}></div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{item.date}</span>
                    <h4 className="text-lg font-bold mt-1 text-slate-900">{item.title}</h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full mt-2 inline-block font-bold uppercase ${
                      item.status === 'Completed' ? 'bg-secondary/10 text-secondary' : 
                      item.status === 'In Progress' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ElectionProgramme;
