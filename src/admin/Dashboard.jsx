import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { useLanguage } from '../context/LanguageContext';
import {
  ShoppingBag,
  Users,
  MessageSquare,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Eye,
  LayoutDashboard
} from 'lucide-react';

const StatCard = ({ title, value, change, isPositive, icon: Icon, color }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100"
  >
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-2xl ${color}`}>
        <Icon size={24} />
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
    <h3 className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-1">{title}</h3>
    <p className="text-3xl font-display font-black text-slate-900">{value}</p>
  </motion.div>
);

const Dashboard = () => {
  const { t } = useLanguage();
  const [counts, setCounts] = React.useState({
    products: '...',
    farmers: '...',
    enquiries: '...',
    views: '12.4k'
  });

  React.useEffect(() => {
    const fetchCounts = async () => {
      try {
        const productsSnap = await getDocs(collection(db, 'products'));
        const pCount = productsSnap.size;
        const enquiriesSnap = await getDocs(collection(db, 'enquiries'));
        const eCount = enquiriesSnap.size;
        const statsRef = doc(db, 'settings', 'statistics');
        const statsSnap = await getDoc(statsRef);
        const farmersCount = statsSnap.exists() ? statsSnap.data().farmers : '10,000';

        setCounts({
          products: pCount.toString(),
          farmers: farmersCount,
          enquiries: eCount.toString(),
          views: '12.4k'
        });
      } catch (error) {
        console.error("Error fetching dashboard counts:", error);
      }
    };
    fetchCounts();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-black text-slate-900">{t('dashboard.title')}</h1>
          <p className="text-slate-500 font-medium mt-1">{t('dashboard.subtitle')}</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title={t('dashboard.totalProducts')}
          value={counts.products}
          change="+12%"
          isPositive={true}
          icon={ShoppingBag}
          color="bg-blue-50 text-blue-500"
        />
        <StatCard
          title={t('dashboard.partnerFarmers')}
          value={counts.farmers}
          change="+5%"
          isPositive={true}
          icon={Users}
          color="bg-primary/10 text-primary"
        />
        <StatCard
          title={t('dashboard.totalEnquiries')}
          value={counts.enquiries}
          change="+18%"
          isPositive={true}
          icon={MessageSquare}
          color="bg-purple-50 text-purple-500"
        />
        <StatCard
          title={t('dashboard.pageViews')}
          value={counts.views}
          change="-2%"
          isPositive={false}
          icon={Eye}
          color="bg-orange-50 text-orange-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* System Overview */}
        <div className="lg:col-span-8 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8 flex flex-col items-center justify-center min-h-[300px] text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
            <LayoutDashboard size={32} />
          </div>
          <h2 className="text-xl font-display font-black text-slate-900">{t('dashboard.analyticsReady')}</h2>
          <p className="text-slate-500 font-medium max-w-md mt-2">
            {t('dashboard.monitoring')}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-gradient-to-br from-primary to-primary-dark p-8 rounded-[2.5rem] text-white shadow-xl shadow-primary/20">
            <h3 className="text-xl font-display font-bold mb-2">{t('dashboard.systemStatus')}</h3>
            <p className="text-white/70 text-sm mb-6 font-medium">{t('dashboard.runningSmoothly')}</p>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest bg-white/10 w-fit px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              {t('admin.online')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
