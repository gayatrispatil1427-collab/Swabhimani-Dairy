import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { TrendingUp, Users, ShoppingCart, DollarSign, ArrowUpRight, ArrowDownRight, Activity, Zap } from 'lucide-react';

const Analytics = () => {
  const { language, t } = useLanguage();

  const stats = [
    { label: t('analytics.totalVisits'), value: '24.5k', change: '+12%', trending: 'up', icon: Users, color: 'blue' },
    { label: t('analytics.conversionRate'), value: '3.2%', change: '+0.5%', trending: 'up', icon: Activity, color: 'purple' },
    { label: t('analytics.avgOrder'), value: '₹450', change: '-2%', trending: 'down', icon: DollarSign, color: 'green' },
    { label: t('analytics.bounceRate'), value: '42%', change: '-5%', trending: 'up', icon: Zap, color: 'amber' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-black text-slate-900">{t('analytics.title')}</h1>
          <p className="text-slate-500 font-medium mt-1">{t('analytics.subtitle')}</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-white border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-600 outline-none focus:border-primary/20 transition-all shadow-sm">
            <option>{t('analytics.filters.last7')}</option>
            <option>{t('analytics.filters.last30')}</option>
            <option>{t('analytics.filters.last12')}</option>
          </select>
          <button className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 transition-all">
            {t('analytics.export')}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 bg-${stat.color}-50 text-${stat.color}-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-black ${stat.trending === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                {stat.change}
                {stat.trending === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </div>
            </div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-display font-black text-slate-900">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Chart Placeholder */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-xl font-display font-black text-slate-900">{t('analytics.engagementTitle')}</h4>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-primary rounded-full"></span>
                <span className="text-xs font-bold text-slate-400">{t('analytics.views')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-secondary rounded-full"></span>
                <span className="text-xs font-bold text-slate-400">{t('analytics.sales')}</span>
              </div>
            </div>
          </div>

          <div className="h-80 w-full bg-slate-50 rounded-[2rem] flex items-center justify-center relative overflow-hidden group border border-slate-100 shadow-sm">
            {/* Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between py-10 px-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-full h-px bg-slate-200/50"></div>
              ))}
            </div>

            <div className="absolute inset-0 flex items-end px-12 pb-14 gap-6 z-10">
              {[40, 70, 45, 90, 65, 80, 55, 95, 75, 85].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group/bar h-full justify-end">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 1 }}
                    className="w-full max-w-[40px] bg-gradient-to-t from-primary to-primary-light rounded-t-2xl shadow-[0_-4px_20px_rgba(var(--color-primary-rgb),0.3)] group-hover/bar:brightness-110 transition-all cursor-pointer relative border-x border-t border-white/20"
                  >
                    {/* Pillar Top Cap Effect */}
                    <div className="absolute top-0 inset-x-0 h-2 bg-white/20 rounded-t-2xl"></div>
                    
                    {/* Tooltip on hover */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-black px-3 py-1.5 rounded-lg shadow-2xl opacity-0 group-hover/bar:opacity-100 transition-all scale-75 group-hover/bar:scale-100 whitespace-nowrap pointer-events-none z-30">
                      {h}k {t('analytics.views')}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Month Labels */}
            <div className="absolute bottom-4 inset-x-0 flex px-12 gap-6 z-20">
              {['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct'].map((m, i) => (
                <span key={i} className="flex-1 text-[10px] font-black text-slate-500 text-center uppercase tracking-tighter">
                  {t(`analytics.months.${m}`)}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Top Products Placeholder */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <h4 className="text-xl font-display font-black text-slate-900 mb-8">{t('analytics.topCategories')}</h4>
          <div className="space-y-6">
            {[
              { name: t('analytics.categories.milk'), value: 85, color: 'blue' },
              { name: t('analytics.categories.ghee'), value: 65, color: 'amber' },
              { name: t('analytics.categories.butter'), value: 45, color: 'yellow' },
              { name: t('analytics.categories.sweets'), value: 30, color: 'rose' },
            ].map((cat, i) => (
              <div key={cat.name} className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-slate-900">{cat.name}</span>
                  <span className="text-slate-400">{cat.value}%</span>
                </div>
                <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.value}%` }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 1 }}
                    className={`h-full bg-${cat.color}-500 rounded-full`}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden group">
            <Zap className="absolute top-[-10px] right-[-10px] text-white/10 w-24 h-24 rotate-12 group-hover:scale-110 transition-transform" />
            <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">{t('analytics.proInsight')}</p>
            <p className="text-sm font-medium leading-relaxed">{t('analytics.proDesc')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
