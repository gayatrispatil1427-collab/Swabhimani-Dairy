import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { CONTACT_INFO, CONTENT } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';

const Contact = () => {
  const { language } = useLanguage();
  const contact = CONTENT[language].contact;

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase text-sm mb-4 inline-block"
          >
            {language === 'EN' ? 'Find Us' : 'आम्हाला शोधा'}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6"
          >
            {language === 'EN' ? 'Visit Our Facility' : 'आमच्या सुविधेला भेट द्या'}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          <div className="space-y-6">
            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100 flex gap-6"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                <MapPin size={28} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2 text-lg">{language === 'EN' ? 'Our Location' : 'आमचे स्थान'}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{contact.address}</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100 flex gap-6"
            >
              <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary shrink-0">
                <Phone size={28} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2 text-lg">{language === 'EN' ? 'Call Us' : 'आम्हाला कॉल करा'}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{contact.phone}</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100 flex gap-6"
            >
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
                <Clock size={28} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2 text-lg">{language === 'EN' ? 'Business Hours' : 'व्यवसायाची वेळ'}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {language === 'EN' ? 'Mon - Sat: 9:00 AM - 7:00 PM' : 'सोम - शनि: सकाळी ९:०० - संध्याकाळी ७:००'} <br />
                  {language === 'EN' ? 'Sunday: Closed' : 'रविवार: सुट्टी'}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Map Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-[2.5rem] overflow-hidden shadow-premium border-8 border-white bg-white min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15273.916893708873!2d74.4754!3d16.6908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQxJzI2LjkiTiA3NMKwMjgNMzEuNCJF!5e0!3m2!1sen!2sin!4v1715080000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Swabhimani Dairy Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
