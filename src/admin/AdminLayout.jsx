import React, { useState, useEffect } from 'react';
import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';
import { auth, rtdb } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { ref, onValue } from 'firebase/database';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingBag,
  ShoppingCart,
  Users,
  Droplets,
  Wallet,
  FileText,
  Monitor,
  UserCheck,
  PieChart,
  Cog,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Bell,
  ShieldCheck,
  ExternalLink,
  Languages,
  MessageSquare
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const AdminLayout = () => {
  const { language, setLanguage, t } = useLanguage();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Listen for Orders
    const ordersRef = ref(rtdb, 'orders');
    const unsubscribeOrders = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const pendingOrders = Object.entries(data)
          .filter(([_, order]) => order.status === 'pending')
          .map(([id, order]) => ({
            id: `order-${id}`,
            title: 'New Order Received',
            desc: `${order.customer?.name} placed an order for ₹${order.total}`,
            time: new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: 'order',
            timestamp: order.createdAt
          }));
        
        setNotifications(prev => {
          const filteredPrev = prev.filter(n => n.type !== 'order');
          return [...filteredPrev, ...pendingOrders].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        });
      }
    });

    // Listen for Enquiries
    const enquiriesRef = ref(rtdb, 'enquiries/submitted');
    const unsubscribeEnquiries = onValue(enquiriesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const unreadEnquiries = Object.entries(data)
          .filter(([_, enquiry]) => enquiry.status === 'unread')
          .map(([id, enquiry]) => ({
            id: `enquiry-${id}`,
            title: 'New Inquiry',
            desc: `${enquiry.name}: ${enquiry.subject}`,
            time: enquiry.createdAt ? new Date(enquiry.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now',
            type: 'inquiry',
            timestamp: enquiry.createdAt || Date.now()
          }));
        
        setNotifications(prev => {
          const filteredPrev = prev.filter(n => n.type !== 'inquiry');
          return [...filteredPrev, ...unreadEnquiries].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        });
      }
    });

    return () => {
      unsubscribeOrders();
      unsubscribeEnquiries();
    };
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate('/admin/login');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [navigate]);

  const toggleMenu = (title) => {
    setOpenMenus(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/admin/login');
  };

  const menuItems = [
    {
      title: t('sidebar.dashboard'),
      icon: LayoutDashboard,
      children: [
        { name: t('sidebar.overview'), path: '/admin/dashboard' },
        { name: t('sidebar.analytics'), path: '/admin/analytics' },
      ]
    },
    {
      title: t('sidebar.productMgmt'),
      icon: ShoppingBag,
      children: [
        { name: t('sidebar.allProducts'), path: '/admin/products' },
      ]
    },
    {
      title: t('sidebar.orderMgmt'),
      icon: ShoppingCart,
      path: '/admin/orders'
    },
    {
      title: t('sidebar.milkCollection'),
      icon: Droplets,
      children: [
        { name: t('sidebar.daily'), path: '/admin/milk/daily' },
        { name: t('sidebar.farmers'), path: '/admin/milk/farmers' },
        { name: t('sidebar.quality'), path: '/admin/milk/reports' },
      ]
    },
    {
      title: t('sidebar.finance'),
      icon: Wallet,
      children: [
        { name: t('sidebar.payments'), path: '/admin/finance/payments' },
        { name: t('sidebar.expenses'), path: '/admin/finance/expenses' },
        { name: t('sidebar.transactions'), path: '/admin/finance/transactions' },
      ]
    },
    {
      title: t('sidebar.inquiries'),
      icon: MessageSquare,
      path: '/admin/enquiries'
    },
    {
      title: t('sidebar.staffMgmt'),
      icon: UserCheck,
      children: [
        { name: t('sidebar.employees'), path: '/admin/staff/employees' },
        { name: t('sidebar.attendance'), path: '/admin/staff/attendance' },
        { name: t('sidebar.delivery'), path: '/admin/staff/delivery' },
      ]
    },
    {
      title: t('sidebar.reportsAnalytics'),
      icon: PieChart,
      children: [
        { name: t('sidebar.salesReports'), path: '/admin/reports/sales' },
        { name: t('sidebar.productReports'), path: '/admin/reports/products' },
        { name: t('sidebar.customerReports'), path: '/admin/reports/customers' },
      ]
    },
    {
      title: t('sidebar.system'),
      icon: Cog,
      children: [
        { name: t('sidebar.notifications'), path: '/admin/notifications' },
        { name: t('sidebar.settings'), path: '/admin/settings' },
      ]
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF7] flex font-sans">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 300 : 80 }}
        className="fixed left-0 top-0 h-screen bg-white z-50 flex flex-col transition-all duration-300 shadow-[20px_0_50px_-15px_rgba(0,0,0,0.03)] border-r border-slate-100"
      >
        {/* Logo Area */}
        <div className="h-24 flex items-center px-6 shrink-0">
          <AnimatePresence mode="wait">
            {isSidebarOpen ? (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shadow-sm">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <span className="block font-display font-black text-slate-900 tracking-tight text-xl leading-none">
                    {t('admin.brand')}
                  </span>
                  <span className="block text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-1">
                    {t('admin.console')}
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="mx-auto"
              >
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary border border-primary/10">
                  <ShieldCheck size={28} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar space-y-1.5 min-h-0">
          {menuItems.map((group) => {
            const Icon = group.icon;
            const hasChildren = group.children && group.children.length > 0;
            const isOpen = openMenus[group.title];
            const isActiveGroup = hasChildren && group.children.some(child => location.pathname === child.path);
            const isSingleActive = !hasChildren && location.pathname === group.path;

            return (
              <div key={group.title} className="space-y-1">
                {hasChildren ? (
                  <>
                    <button
                      onClick={() => isSidebarOpen && toggleMenu(group.title)}
                      className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all group ${isActiveGroup
                        ? 'bg-primary/5 text-primary'
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                    >
                      <Icon size={20} className={`${isActiveGroup ? 'text-primary' : 'group-hover:scale-110 transition-transform'}`} />
                      {isSidebarOpen && (
                        <>
                          <span className="font-bold text-[13px] tracking-wide flex-1 text-left">{group.title}</span>
                          <ChevronRight
                            size={14}
                            className={`transition-transform duration-300 ${isOpen ? 'rotate-90' : ''} opacity-40`}
                          />
                        </>
                      )}
                    </button>

                    <AnimatePresence>
                      {isOpen && isSidebarOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-10 space-y-1 py-1"
                        >
                          {group.children.map((child) => {
                            const isChildActive = location.pathname === child.path;
                            return (
                              <Link
                                key={child.path}
                                to={child.path}
                                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${isChildActive
                                  ? 'text-primary bg-primary/5'
                                  : 'text-slate-400 hover:text-slate-700 hover:bg-slate-50'}`}
                              >
                                {child.name}
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    to={group.path}
                    className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all group ${isSingleActive
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                  >
                    <Icon size={20} className={isSingleActive ? '' : 'group-hover:scale-110 transition-transform'} />
                    {isSidebarOpen && (
                      <span className="font-bold text-[13px] tracking-wide">{group.title}</span>
                    )}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-50 space-y-1 bg-slate-50/30 shrink-0">
          <Link
            to="/"
            className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-500 hover:bg-white hover:text-primary hover:shadow-sm transition-all group"
          >
            <ExternalLink size={20} className="group-hover:scale-110 transition-transform" />
            {isSidebarOpen && <span className="font-bold text-[13px]">{t('admin.viewWebsite')}</span>}
          </Link>

          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-red-500 hover:bg-red-50 transition-all group`}
          >
            <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
            {isSidebarOpen && <span className="font-bold text-[13px]">{t('admin.logout')}</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main
        className="flex-1 transition-all duration-300 h-screen overflow-y-auto custom-scrollbar"
        style={{ marginLeft: isSidebarOpen ? 300 : 80 }}
      >
        {/* Header */}
        <header className="h-24 bg-white/70 backdrop-blur-xl border-b border-slate-100 flex items-center justify-between px-10 sticky top-0 z-40">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="w-12 h-12 flex items-center justify-center hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-primary transition-all border border-transparent hover:border-slate-100"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="h-8 w-px bg-slate-100 hidden sm:block"></div>
            <h1 className="text-xl font-display font-bold text-slate-800 hidden md:block">
              {t('admin.welcome')} <span className="text-primary">{t('admin.admin')}</span>
            </h1>
          </div>

          <div className="flex items-center gap-6">
            {/* Language Switcher */}
            <div className="flex items-center bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
              <button
                onClick={() => setLanguage('EN')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${language === 'EN' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('MR')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${language === 'MR' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                MR
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-100">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('admin.systemOnline')}</span>
            </div>

            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className={`relative w-12 h-12 flex items-center justify-center rounded-2xl transition-all group ${isNotificationsOpen ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:text-primary hover:bg-slate-50'}`}
              >
                <Bell size={22} className="group-hover:rotate-12 transition-transform" />
                {notifications.length > 0 && (
                  <>
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1.5 flex items-center justify-center bg-red-500 text-white text-[10px] font-black rounded-full border-2 border-white shadow-sm z-10"
                    >
                      {notifications.length}
                    </motion.span>
                    <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 bg-red-500 rounded-full animate-ping opacity-25"></span>
                  </>
                )}
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsNotificationsOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-80 bg-white rounded-[2rem] shadow-2xl border border-slate-100 z-50 overflow-hidden"
                    >
                      <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                        <h3 className="font-display font-bold text-slate-900">Notifications</h3>
                        <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase">
                          {notifications.length} New
                        </span>
                      </div>
                      <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
                        {notifications.length > 0 ? (
                          notifications.map((notif) => (
                            <div key={notif.id} className="p-5 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-0 group">
                              <div className="flex gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                  notif.type === 'order' ? 'bg-green-50 text-green-500' : 
                                  notif.type === 'inquiry' ? 'bg-blue-50 text-blue-500' : 'bg-amber-50 text-amber-500'
                                }`}>
                                  {notif.type === 'order' ? <ShoppingCart size={18} /> : 
                                   notif.type === 'inquiry' ? <MessageSquare size={18} /> : <Bell size={18} />}
                                </div>
                                <div>
                                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">{notif.title}</h4>
                                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{notif.desc}</p>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">{notif.time}</p>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="py-12 flex flex-col items-center justify-center text-center opacity-50 px-6">
                            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-3">
                              <Bell size={24} />
                            </div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">No new notifications</p>
                          </div>
                        )}
                      </div>
                      <Link 
                        to="/admin/notifications"
                        onClick={() => setIsNotificationsOpen(false)}
                        className="block w-full py-4 text-center text-xs font-black text-primary uppercase tracking-widest bg-slate-50 hover:bg-slate-100 transition-colors"
                      >
                        View All Activity
                      </Link>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-4 pl-6 border-l border-slate-100">
              <div className="text-right hidden lg:block">
                <p className="text-sm font-bold text-slate-900">Swabhimani Admin</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user?.email || 'admin@swabhimani.com'}</p>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center font-display font-black text-lg shadow-lg shadow-primary/20 cursor-pointer"
              >
                {user?.email?.charAt(0).toUpperCase() || 'A'}
              </motion.div>
            </div>
          </div>
        </header>

        {/* Dynamic Content Container */}
        <div className="p-8 lg:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Outlet />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
