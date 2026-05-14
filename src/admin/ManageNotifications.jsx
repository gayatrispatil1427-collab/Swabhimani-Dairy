import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  ShoppingCart, 
  MessageSquare, 
  Settings, 
  Clock, 
  Trash2, 
  CheckCircle2,
  Filter,
  Search
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ManageNotifications = () => {
  const { language } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Order Received', desc: 'Rahul Patil placed an order for 5L Milk', time: '2 mins ago', type: 'order', read: false },
    { id: 2, title: 'New Inquiry', desc: 'Gayatri Patil sent a message about bulk pricing', time: '1 hour ago', type: 'inquiry', read: false },
    { id: 3, title: 'System Update', desc: 'Admin panel updated to version 2.4.0 with new features', time: '5 hours ago', type: 'system', read: true },
    { id: 4, title: 'Stock Alert', desc: 'Cow Ghee 1kg is running low in stock', time: '1 day ago', type: 'system', read: true },
    { id: 5, title: 'New Order', desc: 'Amit Deshmukh ordered Paneer & Curd', time: '2 days ago', type: 'order', read: true },
  ]);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const filteredNotifications = notifications.filter(n => {
    const matchesFilter = filter === 'all' || n.type === filter;
    const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         n.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-display font-black text-slate-900">
            {language === 'EN' ? 'Notifications Center' : 'सूचना केंद्र'}
          </h1>
          <p className="text-slate-500 font-medium mt-1">Stay updated with real-time activities and alerts.</p>
        </div>
        <button 
          onClick={markAllAsRead}
          className="px-6 py-3 bg-primary/5 text-primary font-bold rounded-2xl hover:bg-primary hover:text-white transition-all flex items-center gap-2 text-sm border border-primary/10"
        >
          <CheckCircle2 size={18} />
          Mark all as read
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-4 items-center">
        <div className="flex gap-2 p-1 bg-slate-50 rounded-2xl w-full lg:w-auto overflow-x-auto no-scrollbar">
          {['all', 'order', 'inquiry', 'system'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap ${filter === f ? 'bg-white text-primary shadow-sm ring-1 ring-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative flex-1 w-full group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search alerts..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl outline-none border border-transparent focus:border-primary/20 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notif) => (
              <motion.div
                key={notif.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`group relative bg-white p-6 rounded-[2.5rem] border transition-all duration-300 flex items-start gap-6 ${notif.read ? 'border-slate-100 opacity-70' : 'border-primary/20 shadow-xl shadow-primary/5'}`}
              >
                {!notif.read && (
                  <div className="absolute top-8 left-3 w-1.5 h-1.5 bg-primary rounded-full"></div>
                )}
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                  notif.type === 'order' ? 'bg-green-50 text-green-500' : 
                  notif.type === 'inquiry' ? 'bg-blue-50 text-blue-500' : 'bg-amber-50 text-amber-500'
                }`}>
                  {notif.type === 'order' ? <ShoppingCart size={24} /> : 
                   notif.type === 'inquiry' ? <MessageSquare size={24} /> : <Bell size={24} />}
                </div>

                <div className="flex-1 min-w-0 py-1">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className={`font-bold text-slate-900 truncate ${notif.read ? '' : 'text-lg'}`}>
                      {notif.title}
                    </h3>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 shrink-0">
                      <Clock size={12} />
                      {notif.time}
                    </span>
                  </div>
                  <p className="text-slate-500 font-medium mt-1 leading-relaxed">{notif.desc}</p>
                </div>

                <div className="flex items-center gap-2 self-center lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => deleteNotification(notif.id)}
                    className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    title="Delete notification"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="py-20 flex flex-col items-center text-center opacity-50">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
                <Bell size={32} />
              </div>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No notifications found</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ManageNotifications;
