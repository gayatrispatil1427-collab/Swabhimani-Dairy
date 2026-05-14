import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MessageSquare, User, Phone, Mail, CheckCircle, Loader2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { db, rtdb } from '../../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { ref as rtdbRef, set, push, serverTimestamp, update, onDisconnect } from 'firebase/database';

const Enquiry = () => {
  const { language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [leadId, setLeadId] = useState(null);

  // Realtime Lead Capture Logic
  React.useEffect(() => {
    if (!rtdb || !formData.name && !formData.phone && !formData.email) return;

    const saveLead = async () => {
      try {
        let currentLeadId = leadId;
        if (!currentLeadId) {
          const newLeadRef = push(rtdbRef(rtdb, 'enquiries/leads'));
          currentLeadId = newLeadRef.key;
          setLeadId(currentLeadId);
          
          // Clean up if they disconnect/close tab
          onDisconnect(rtdbRef(rtdb, `enquiries/leads/${currentLeadId}`)).remove();
        }

        await update(rtdbRef(rtdb, `enquiries/leads/${currentLeadId}`), {
          ...formData,
          lastActive: serverTimestamp(),
          status: 'filling',
          language
        });
      } catch (err) {
        console.error("Lead capture error:", err);
      }
    };

    const timeoutId = setTimeout(saveLead, 1000);
    return () => clearTimeout(timeoutId);
  }, [formData, language, rtdb]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rtdb) {
      setError(language === 'EN' ? "Database connection not ready. Please refresh." : "डेटाबेस कनेक्शन तयार नाही. कृपया रिफ्रेश करा.");
      return;
    }
    
    setLoading(true);
    setError(null);

    // Timeout to prevent infinite loading
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Request timed out')), 15000)
    );

    try {
      // 1. Save to Realtime Database (Priority)
      const submitPromise = (async () => {
        const newEnquiryRef = push(rtdbRef(rtdb, 'enquiries/submitted'));
        await set(newEnquiryRef, {
          ...formData,
          status: 'unread',
          subject: 'General Inquiry',
          createdAt: new Date().toISOString(),
          timestamp: serverTimestamp(),
          language
        });

        // Remove the lead since it's now a formal enquiry
        if (leadId) {
          try {
            await set(rtdbRef(rtdb, `enquiries/leads/${leadId}`), null);
          } catch (e) {
            console.warn("Lead removal failed, but enquiry was submitted");
          }
        }
      })();

      // Race the submission against a 15s timeout
      await Promise.race([submitPromise, timeoutPromise]);

      // 2. Background Firestore Backup (Don't wait for it)
      if (db) {
        addDoc(collection(db, 'enquiries'), {
          ...formData,
          status: 'unread',
          subject: 'General Inquiry',
          createdAt: new Date().toISOString(),
          timestamp: new Date()
        }).catch(e => console.warn("Firestore backup failed"));
      }
      
      // Success!
      setSuccess(true);
      setFormData({ name: '', phone: '', email: '', message: '' });
      setLeadId(null);

      // Scroll to success message
      const element = document.getElementById('enquiry');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }

    } catch (error) {
      console.error("Error sending inquiry:", error);
      const errorMsg = error.message === 'Request timed out' 
        ? (language === 'EN' ? "The connection is slow. We'll try to process your message in the background. You can also call us directly." : "कनेक्शन संथ आहे. आम्ही बॅकग्राउंडमध्ये तुमच्या संदेशावर प्रक्रिया करण्याचा प्रयत्न करू. तुम्ही आम्हाला थेट कॉल देखील करू शकता.")
        : (language === 'EN' ? "Unable to send inquiry right now. Please check your internet or contact us via phone." : "आता चौकशी पाठवता आली नाही. कृपया तुमचे इंटरनेट तपासा किंवा फोनद्वारे आमच्याशी संपर्क साधा.");
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="enquiry" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]"></div>

      <div className="container relative z-10">
        <div className="bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Info Side */}
          <div className="lg:w-2/5 p-12 lg:p-20 bg-primary text-white flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 -translate-y-16 blur-2xl"></div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8 relative z-10"
            >
              <h2 className="text-4xl font-display font-bold">
                {language === 'EN' ? 'Have an Inquiry?' : 'काही चौकशी आहे?'}
              </h2>
              <p className="text-primary-light/80 text-lg leading-relaxed">
                {language === 'EN' 
                  ? "Whether you are a retailer, a farmer, or a curious customer, we'd love to hear from you. Fill out the form and our team will get back to you within 24 hours."
                  : "तुम्ही किरकोळ विक्रेते, शेतकरी किंवा उत्सुक ग्राहक असाल, आम्हाला तुमच्याकडून ऐकायला आवडेल. फॉर्म भरा आणि आमचा कार्यसंघ २४ तासांच्या आत तुमच्याशी संपर्क साधेल."}
              </p>
              
              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all duration-300">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">{language === 'EN' ? 'Chat with us' : 'आमच्याशी चॅट करा'}</h4>
                    <p className="text-sm text-primary-light/60">support@swabhimanidairy.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">{language === 'EN' ? 'Call us' : 'आम्हाला कॉल करा'}</h4>
                    <p className="text-sm text-primary-light/60">+91-9270012399</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-12 lg:p-20 bg-white relative min-h-[500px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="w-full flex flex-col items-center justify-center text-center p-8"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12, stiffness: 200 }}
                    className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-8 shadow-inner"
                  >
                    <CheckCircle size={48} />
                  </motion.div>
                  <h3 className="text-3xl font-display font-black text-slate-900 mb-4">
                    {language === 'EN' ? 'Thank You!' : 'धन्यवाद!'}
                  </h3>
                  <p className="text-slate-500 font-medium max-w-sm text-lg leading-relaxed">
                    {language === 'EN' 
                      ? 'Your inquiry has been sent successfully. Our team will contact you shortly.'
                      : 'तुमची चौकशी यशस्वीपणे पाठवली गेली आहे. आमचा कार्यसंघ लवकरच तुमच्याशी संपर्क साधेल.'}
                  </p>
                  <button 
                    onClick={() => setSuccess(false)}
                    className="mt-10 px-8 py-3 bg-primary/5 text-primary rounded-xl font-bold hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    {language === 'EN' ? 'Send another inquiry' : 'दुसरी चौकशी पाठवा'}
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">
                        {language === 'EN' ? 'Full Name' : 'पूर्ण नाव'}
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="text" 
                          placeholder={language === 'EN' ? 'John Doe' : 'उदा. राहुल पाटील'}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white outline-none transition-all"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">
                        {language === 'EN' ? 'Phone Number' : 'फोन नंबर'}
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="tel" 
                          placeholder="+91 98765 43210"
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white outline-none transition-all"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      {language === 'EN' ? 'Email Address' : 'ईमेल पत्ता'}
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        required
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white outline-none transition-all"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      {language === 'EN' ? 'Your Message' : 'तुमचा संदेश'}
                    </label>
                    <textarea 
                      required
                      rows="4" 
                      placeholder={language === 'EN' ? "Tell us what you're looking for..." : "तुम्ही काय शोधत आहात ते आम्हाला सांगा..."}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white outline-none transition-all resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>

                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600"
                    >
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0"></div>
                      <p className="text-sm font-bold">{error}</p>
                    </motion.div>
                  )}

                  <div className="flex items-center justify-between px-2">
                    {leadId && !loading && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-2 text-primary/60 text-xs font-bold uppercase tracking-widest"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
                        <span>{language === 'EN' ? 'Auto-saving draft...' : 'मसुदा आपोआप जतन होत आहे...'}</span>
                      </motion.div>
                    )}
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    type="submit"
                    className="w-full btn-primary !py-4 flex items-center justify-center gap-2 text-lg shadow-xl disabled:opacity-70"
                  >
                    {loading ? (
                      <div className="flex items-center gap-3">
                        <Loader2 className="animate-spin" size={20} />
                        <span>{language === 'EN' ? 'Sending...' : 'पाठवत आहे...'}</span>
                      </div>
                    ) : (
                      <>{language === 'EN' ? 'Send Inquiry' : 'चौकशी पाठवा'} <Send size={20} /></>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Enquiry;

