import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { 
  doc, 
  getDoc, 
  setDoc,
  updateDoc 
} from 'firebase/firestore';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Save, 
  Loader2, 
  Users, 
  History, 
  CheckCircle,
  Truck,
  Heart
} from 'lucide-react';

const ManageStats = () => {
  const [stats, setStats] = useState({
    years: '16',
    farmers: '10,000',
    delivery: '50',
    satisfied: '100k'
  });
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      if (!db) return;
      const docRef = doc(db, 'settings', 'statistics');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setStats(docSnap.data());
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    setSuccess(false);
    try {
      await setDoc(doc(db, 'settings', 'statistics'), {
        ...stats,
        updatedAt: new Date().toISOString()
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("Error saving stats:", error);
    } finally {
      setSaveLoading(false);
    }
  };


  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-black text-slate-900">Manage Statistics</h1>
        <p className="text-slate-500 font-medium mt-1">Update the achievement counters displayed on the home page.</p>
      </div>

      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSave}
        className="bg-white rounded-[2.5rem] shadow-premium p-8 md:p-12 border border-slate-100"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Years of Excellence */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-500 rounded-xl">
                <History size={20} />
              </div>
              <label className="text-sm font-black text-slate-900 uppercase tracking-widest">Years of Excellence</label>
            </div>
            <input 
              type="text" 
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary/20 transition-all font-display font-black text-2xl text-slate-900"
              value={stats.years}
              onChange={(e) => setStats({...stats, years: e.target.value})}
              placeholder="15"
            />
            <p className="text-xs text-slate-400 font-medium px-2">Total years since foundation (2008)</p>
          </div>

          {/* Partner Farmers */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 text-primary rounded-xl">
                <Users size={20} />
              </div>
              <label className="text-sm font-black text-slate-900 uppercase tracking-widest">Partner Farmers</label>
            </div>
            <input 
              type="text" 
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary/20 transition-all font-display font-black text-2xl text-slate-900"
              value={stats.farmers}
              onChange={(e) => setStats({...stats, farmers: e.target.value})}
              placeholder="10,000"
            />
            <p className="text-xs text-slate-400 font-medium px-2">Number of farmers in the collective</p>
          </div>

          {/* Delivery Points */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 text-orange-500 rounded-xl">
                <Truck size={20} />
              </div>
              <label className="text-sm font-black text-slate-900 uppercase tracking-widest">Delivery Routes</label>
            </div>
            <input 
              type="text" 
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary/20 transition-all font-display font-black text-2xl text-slate-900"
              value={stats.delivery}
              onChange={(e) => setStats({...stats, delivery: e.target.value})}
              placeholder="50"
            />
            <p className="text-xs text-slate-400 font-medium px-2">Daily milk collection & delivery routes</p>
          </div>

          {/* Satisfied Customers */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-50 text-red-500 rounded-xl">
                <Heart size={20} />
              </div>
              <label className="text-sm font-black text-slate-900 uppercase tracking-widest">Happy Families</label>
            </div>
            <input 
              type="text" 
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary/20 transition-all font-display font-black text-2xl text-slate-900"
              value={stats.satisfied}
              onChange={(e) => setStats({...stats, satisfied: e.target.value})}
              placeholder="100k"
            />
            <p className="text-xs text-slate-400 font-medium px-2">Total customer base reached</p>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-end gap-6 pt-8 border-t border-slate-50">
          <button 
            type="submit" 
            disabled={saveLoading}
            className="btn-primary !py-4 px-12 flex items-center gap-3 disabled:opacity-70 shadow-xl shadow-primary/20"
          >
            {saveLoading ? <Loader2 className="animate-spin" size={20} /> : <><Save size={20} /> <span>Save Changes</span></>}
          </button>
        </div>
      </motion.form>

      {/* Success Toast */}
      <AnimatePresence>
        {success && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 20, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-0 left-1/2 z-[200] bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 backdrop-blur-xl"
          >
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
              <CheckCircle size={18} />
            </div>
            <div>
              <p className="font-bold text-sm">Changes Saved Successfully</p>
              <p className="text-[10px] text-white/50 font-black uppercase tracking-widest mt-0.5">Live Website Updated</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageStats;
